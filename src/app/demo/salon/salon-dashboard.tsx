"use client";

import { useEffect, useState, type FormEvent } from "react";
import { IconCheck, IconPlus, IconRotateClockwise } from "@tabler/icons-react";
import {
  SALON_STORAGE_KEY,
  appointmentEnd,
  demoServices,
  displayTime,
  findOverlap,
  localDateKey,
  parseTimeInput,
  restoreDay,
  sampleDay,
  scheduleForStylist,
  slotFitsToday,
  stylists,
  suggestStart,
  timeInputValue,
  type Appointment,
  type DemoDay,
  type DemoService,
  type Stylist,
} from "@/lib/salon-demo";

type Draft = { stylist: Stylist; service: DemoService; time: string };

const statusText = { scheduled: "Scheduled", completed: "Completed", cancelled: "Cancelled" };
const statusStyle = {
  scheduled: "bg-background text-neutral-800",
  completed: "bg-sage text-neutral-900",
  cancelled: "bg-neutral-100 text-neutral-700",
};
const fieldStyle = "mt-1 min-h-11 w-full min-w-0 rounded-lg border border-neutral-400 bg-[#faf8f5] px-3 py-2 text-base text-neutral-900 aria-invalid:border-red-700";
const secondaryButton = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-neutral-400 px-3 py-1 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-600 hover:bg-background";

function suggestedDraft(appointments: Appointment[], stylist: Stylist = "maya", service: DemoService = "haircut"): Draft {
  return { stylist, service, time: suggestStart(appointments, stylist, service) };
}

function focusAfterRender(id: string) {
  window.requestAnimationFrame(() => document.getElementById(id)?.focus());
}

export default function SalonDashboard() {
  const [day, setDay] = useState<DemoDay | null>(null);
  const [draft, setDraft] = useState<Draft>({ stylist: "maya", service: "haircut", time: "10:00" });
  const [editingId, setEditingId] = useState<number>();
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let openDate = "";

    function refreshDate() {
      const date = localDateKey();
      if (openDate === date) return;

      let nextDay: DemoDay;
      try {
        nextDay = restoreDay(window.localStorage.getItem(SALON_STORAGE_KEY), date);
      } catch {
        setStorageAvailable(false);
        nextDay = sampleDay(date);
      }

      openDate = date;
      setDay(nextDay);
      setEditingId(undefined);
      setDraft(suggestedDraft(nextDay.appointments));
      setError("");
      setNotice("");
    }

    const frame = window.requestAnimationFrame(refreshDate);
    window.addEventListener("focus", refreshDate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("focus", refreshDate);
    };
  }, []);

  function latestDay() {
    const date = localDateKey();
    if (storageAvailable) {
      try {
        return restoreDay(window.localStorage.getItem(SALON_STORAGE_KEY), date);
      } catch {
        setStorageAvailable(false);
      }
    }
    return day?.date === date ? day : sampleDay(date);
  }

  function saveDay(nextDay: DemoDay) {
    if (storageAvailable) {
      try {
        window.localStorage.setItem(SALON_STORAGE_KEY, JSON.stringify(nextDay));
      } catch {
        setStorageAvailable(false);
      }
    }
    setDay(nextDay);
  }

  function resetEditor(appointments: Appointment[]) {
    setDraft(suggestedDraft(appointments));
    setEditingId(undefined);
    setError("");
  }

  function getDayForAction() {
    const currentDay = latestDay();
    setDay(currentDay);
    if (currentDay.date === day?.date) return currentDay;

    resetEditor(currentDay.appointments);
    setNotice("Today’s sample schedule is ready.");
  }

  function submitAppointment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const currentDay = getDayForAction();
    if (!currentDay) return;

    const { appointments } = currentDay;
    const { time, stylist, service } = draft;
    const start = parseTimeInput(time);
    const slot = { stylist, service, start: start ?? -1 };
    const overlap = start === null ? undefined : findOverlap(appointments, slot, editingId);
    const validationError = start === null ? "Choose a start time." :
      !slotFitsToday(slot) ? "Choose a start time that keeps the appointment within today." :
      overlap ? `${stylists[stylist]} already has an appointment from ${displayTime(overlap.start)} to ${displayTime(appointmentEnd(overlap))}. Choose another time or stylist.` : "";

    if (validationError) {
      setNotice("");
      setError(validationError);
      focusAfterRender("salon-time");
      return;
    }

    if (editingId !== undefined && !appointments.some(({ id, status }) => id === editingId && status === "scheduled")) {
      resetEditor(appointments);
      setNotice("That appointment can no longer be edited.");
      focusAfterRender(`salon-appointment-${editingId}`);
      return;
    }

    const id = editingId ?? Math.max(0, ...appointments.map((appointment) => appointment.id)) + 1;
    const appointment: Appointment = { ...slot, id, status: "scheduled" };
    const next = editingId === undefined
      ? [...appointments, appointment]
      : appointments.map((item) => item.id === id ? appointment : item);

    saveDay({ ...currentDay, appointments: next });
    setEditingId(undefined);
    setDraft(suggestedDraft(next, stylist, service));
    setError("");
    setNotice(`Guest ${id}’s appointment ${editingId === undefined ? "added" : "updated"}.`);
    focusAfterRender(editingId === undefined ? `salon-complete-${id}` : `salon-appointment-${id}`);
  }

  function startEdit(id: number) {
    const currentDay = getDayForAction();
    if (!currentDay) return;

    const appointment = currentDay.appointments.find((item) => item.id === id && item.status === "scheduled");
    if (!appointment) return;

    setEditingId(id);
    setDraft({ stylist: appointment.stylist, service: appointment.service, time: timeInputValue(appointment.start) });
    setError("");
    setNotice("");
    focusAfterRender("salon-stylist");
  }

  function closeAppointment(id: number, status: "completed" | "cancelled") {
    const currentDay = getDayForAction();
    if (!currentDay) return;
    if (!currentDay.appointments.some((appointment) => appointment.id === id && appointment.status === "scheduled")) return;

    const appointments = currentDay.appointments.map((appointment) =>
      appointment.id === id ? { ...appointment, status } : appointment,
    );
    saveDay({ ...currentDay, appointments });
    if (editingId === id) resetEditor(appointments);
    setNotice(`Guest ${id}’s appointment ${status}.`);
    focusAfterRender(`salon-appointment-${id}`);
  }

  function resetDemo() {
    const nextDay = sampleDay(localDateKey());
    saveDay(nextDay);
    resetEditor(nextDay.appointments);
    setNotice("Demo reset. The original sample appointments are back.");
  }

  if (!day) {
    return (
      <section className="rounded-2xl border border-black/15 bg-white/75 p-5" aria-label="Sample schedule">
        <p role="status">Loading today’s sample schedule…</p>
        <noscript>Enable JavaScript to try the interactive schedule.</noscript>
      </section>
    );
  }

  const minutes = parseTimeInput(draft.time);
  const duration = demoServices[draft.service].minutes;
  const end = minutes === null ? null : minutes + duration;
  const dateLabel = new Date(`${day.date}T12:00:00`).toLocaleDateString(undefined, {
    weekday: "long", month: "long", day: "numeric",
  });

  return (
    <section aria-labelledby="salon-schedule-heading">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 pt-1">
        <div>
          <h2 id="salon-schedule-heading" className="text-3xl font-bold">Today’s schedule</h2>
          <p className="text-base text-neutral-700"><time dateTime={day.date}>{dateLabel}</time> · Sample Salon</p>
        </div>
        <button type="button" className={secondaryButton} onClick={resetDemo}>
          <IconRotateClockwise size={17} aria-hidden="true" /> Reset demo
        </button>
      </div>
      <p className={notice ? "mb-4 rounded-xl border border-olive/30 bg-sage px-4 py-2 text-neutral-900" : "sr-only"} role="status" aria-atomic="true">{notice}</p>
      {!storageAvailable && <p role="status" className="mb-4 rounded-xl border border-neutral-400 bg-white/75 px-4 py-2 text-neutral-800">Browser storage is unavailable. You can still try the demo, and changes will last until you reload.</p>}

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-5 xl:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <form onSubmit={submitAppointment} noValidate aria-labelledby="salon-editor-heading" className="space-y-3 rounded-2xl border border-black/15 bg-white p-5 md:p-6">
          <div>
            <h3 id="salon-editor-heading" className="text-2xl font-bold">
              {editingId === undefined ? "Add an appointment" : `Edit Guest ${editingId}’s appointment`}
            </h3>
            <p className="mt-1 text-neutral-700">Guest labels are generated for you. Changes stay in this browser.</p>
          </div>
          <label htmlFor="salon-stylist" className="block font-semibold">
            Stylist
            <select id="salon-stylist" name="stylist" value={draft.stylist} className={`${fieldStyle} scroll-mt-24`} onChange={(event) => {
              setDraft({ ...draft, stylist: event.target.value as Stylist });
              setError("");
              setNotice("");
            }}>
              {Object.entries(stylists).map(([value, name]) => <option key={value} value={value}>{name}</option>)}
            </select>
          </label>
          <label htmlFor="salon-service" className="block font-semibold">
            Service
            <select id="salon-service" name="service" value={draft.service} className={fieldStyle} onChange={(event) => {
              setDraft({ ...draft, service: event.target.value as DemoService });
              setError("");
              setNotice("");
            }}>
              {Object.entries(demoServices).map(([value, { name, minutes }]) => <option key={value} value={value}>{name} · {minutes} min</option>)}
            </select>
          </label>
          <div>
            <label htmlFor="salon-time" className="block font-semibold">Start time</label>
            <input id="salon-time" name="time" type="time" required value={draft.time}
              className={`${fieldStyle} scroll-mt-24`} aria-invalid={!!error} aria-describedby={error ? "salon-time-error salon-end-time" : "salon-end-time"}
              onChange={(event) => {
                setDraft({ ...draft, time: event.target.value });
                setError("");
                setNotice("");
              }} />
            {error && <p id="salon-time-error" role="alert" className="mt-2 text-sm font-semibold text-red-800">{error}</p>}
            <p id="salon-end-time" className="mt-2 text-sm text-neutral-700">
              {end === null ? `Service duration · ${duration} min` : end > 1440 ? "This appointment would end tomorrow." : `Ends at ${displayTime(end)} · ${duration} min`}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-black px-5 py-2 text-base font-medium text-white transition-colors hover:bg-gray-800">
              {editingId === undefined ? <><IconPlus size={18} aria-hidden="true" /> Add appointment</> : <><IconCheck size={18} aria-hidden="true" /> Save changes</>}
            </button>
            {editingId !== undefined && <button type="button" className={secondaryButton} onClick={() => {
              resetEditor(day.appointments);
              focusAfterRender(`salon-edit-${editingId}`);
            }}>Discard edit</button>}
          </div>
        </form>

        <div className="grid min-w-0 items-start gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {Object.entries(stylists).map(([key, name]) => {
            const appointments = scheduleForStylist(day.appointments, key as Stylist);
            return (
              <section key={key} aria-labelledby={`salon-stylist-${key}`} className="min-w-0 overflow-hidden rounded-2xl border border-black/15 bg-white/75">
                <h3 id={`salon-stylist-${key}`} className="border-b border-black/10 bg-sage px-4 py-3 text-xl font-bold">{name}</h3>
                {appointments.length === 0 ? <p className="px-4 py-5 text-neutral-700">No sample appointments.</p> : (
                  <ul className="divide-y divide-black/10">
                    {appointments.map((appointment) => (
                      <li id={`salon-appointment-${appointment.id}`} key={appointment.id} tabIndex={-1} className="scroll-mt-24 px-4 py-4 focus:outline-2 focus:-outline-offset-2 focus:outline-olive">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h4 className="text-lg font-bold">{demoServices[appointment.service].name}</h4>
                            <p className="text-sm text-neutral-700">Guest {appointment.id}</p>
                          </div>
                          <span className={`rounded-lg px-2 py-1 text-sm font-semibold ${statusStyle[appointment.status]}`}>{statusText[appointment.status]}</span>
                        </div>
                        <p className="mt-2 text-base text-neutral-800">{displayTime(appointment.start)}–{displayTime(appointmentEnd(appointment))}</p>
                        {appointment.status === "scheduled" && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            <button id={`salon-complete-${appointment.id}`} type="button" aria-label={`Complete Guest ${appointment.id} appointment`}
                              className="inline-flex min-h-11 items-center rounded-lg border border-olive/45 bg-sage px-3 py-1 text-sm font-semibold text-neutral-900 hover:bg-[#bdcfab]"
                              onClick={() => closeAppointment(appointment.id, "completed")}>Complete</button>
                            <button id={`salon-edit-${appointment.id}`} type="button" aria-label={`Edit Guest ${appointment.id} appointment`} className={secondaryButton}
                              onClick={() => startEdit(appointment.id)}>Edit</button>
                            <button type="button" aria-label={`Cancel Guest ${appointment.id} appointment`} className={secondaryButton}
                              onClick={() => closeAppointment(appointment.id, "cancelled")}>Cancel</button>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}

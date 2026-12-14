export const SALON_DEMO_PATH = "/demo/salon";
export const SALON_DEMO_TITLE = "Salon dashboard demo";
export const SALON_DEMO_DESCRIPTION =
  "Try a sample salon schedule. Add an appointment, see each stylist’s schedule, and catch overlaps.";
export const SALON_DEMO_LABEL = "Interactive demo · Sample data";
export const SALON_STORAGE_KEY = "drape:salon-demo:v1";

export const stylists = { maya: "Maya", jamie: "Jamie" } as const;
export const demoServices = {
  haircut: { name: "Haircut", minutes: 30 },
  style: { name: "Wash and style", minutes: 45 },
  colour: { name: "Colour", minutes: 60 },
} as const;

export type Stylist = keyof typeof stylists;
export type DemoService = keyof typeof demoServices;
type Status = "scheduled" | "completed" | "cancelled";

export type AppointmentSlot = {
  stylist: Stylist;
  service: DemoService;
  start: number;
};

export type Appointment = AppointmentSlot & { id: number; status: Status };
export type DemoDay = { date: string; appointments: Appointment[] };

export const sampleAppointments = [
  { id: 1, stylist: "maya", service: "haircut", start: 570, status: "scheduled" },
  { id: 2, stylist: "jamie", service: "style", start: 600, status: "scheduled" },
  { id: 3, stylist: "maya", service: "colour", start: 660, status: "scheduled" },
] as const satisfies readonly Appointment[];

export function localDateKey(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function sampleDay(date: string): DemoDay {
  return { date, appointments: sampleAppointments.map((appointment) => ({ ...appointment })) };
}

export function appointmentEnd(slot: AppointmentSlot) {
  return slot.start + demoServices[slot.service].minutes;
}

export function slotFitsToday(slot: AppointmentSlot) {
  return Number.isInteger(slot.start) && slot.start >= 0 && appointmentEnd(slot) <= 1440;
}

export function findOverlap(appointments: Appointment[], slot: AppointmentSlot, editingId?: number) {
  return appointments.find((appointment) =>
    appointment.id !== editingId && appointment.stylist === slot.stylist &&
    appointment.status === "scheduled" && slot.start < appointmentEnd(appointment) &&
    appointment.start < appointmentEnd(slot),
  );
}

export function scheduleForStylist(appointments: Appointment[], stylist: Stylist) {
  return appointments.filter((appointment) => appointment.stylist === stylist)
    .sort((a, b) => a.start - b.start || a.id - b.id);
}

export function suggestStart(appointments: Appointment[], stylist: Stylist, service: DemoService) {
  for (let start = 600; start < 1080; start += 15) {
    const slot = { stylist, service, start };
    if (!findOverlap(appointments, slot)) return timeInputValue(start);
  }
  return "";
}

export function parseTimeInput(value: string) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + minutes;
}

export function timeInputValue(minutes: number) {
  const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
  return `${hours}:${String(minutes % 60).padStart(2, "0")}`;
}

export function displayTime(minutes: number) {
  if (minutes === 1440) return "Midnight";
  const hour = Math.floor(minutes / 60);
  const remainder = String(minutes % 60).padStart(2, "0");
  return `${hour % 12 || 12}:${remainder} ${hour < 12 ? "AM" : "PM"}`;
}

function isAppointment(value: unknown): value is Appointment {
  if (!value || typeof value !== "object") return false;
  const { id, service, stylist, start, status } = value as Record<string, unknown>;
  return typeof id === "number" && Number.isSafeInteger(id) && id > 0 &&
    typeof stylist === "string" && Object.hasOwn(stylists, stylist) &&
    typeof service === "string" && Object.hasOwn(demoServices, service) &&
    typeof start === "number" && slotFitsToday({ stylist: stylist as Stylist, service: service as DemoService, start }) &&
    (status === "scheduled" || status === "completed" || status === "cancelled");
}

export function restoreDay(stored: string | null, date: string): DemoDay {
  if (stored) {
    try {
      const data: unknown = JSON.parse(stored);
      if (data && typeof data === "object") {
        const { date: savedDate, appointments } = data as Record<string, unknown>;
        if (savedDate === date && Array.isArray(appointments) && appointments.every(isAppointment)) {
          const ids = new Set(appointments.map(({ id }) => id));
          if (ids.size === appointments.length && appointments.every((appointment) =>
            appointment.status !== "scheduled" || !findOverlap(appointments, appointment, appointment.id),
          )) return { date, appointments };
        }
      }
    } catch {
      // A malformed local copy can be replaced with the sample schedule.
    }
  }
  return sampleDay(date);
}

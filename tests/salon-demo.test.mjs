import assert from "node:assert/strict";
import test from "node:test";
import {
  appointmentEnd,
  findOverlap,
  localDateKey,
  parseTimeInput,
  restoreDay,
  sampleDay,
  scheduleForStylist,
  slotFitsToday,
  suggestStart,
} from "../src/lib/salon-demo.ts";

const today = "2026-12-14";
const mayaHaircut = { stylist: "maya", service: "haircut", start: 600 };

test("suggests a free slot even when another stylist is working", () => {
  const { appointments } = sampleDay(today);
  assert.equal(suggestStart(appointments, "maya", "haircut"), "10:00");
  assert.equal(findOverlap(appointments, mayaHaircut), undefined);
  assert.equal(findOverlap(appointments, { ...mayaHaircut, stylist: "jamie" })?.id, 2);
  assert.equal(findOverlap(appointments, { ...mayaHaircut, start: 585 })?.id, 1);
});

test("can edit an existing appointment and reuse slots after completion or cancellation", () => {
  const { appointments } = sampleDay(today);
  const slot = { ...mayaHaircut, start: 570 };
  assert.equal(findOverlap(appointments, slot)?.id, 1);
  assert.equal(findOverlap(appointments, slot, 1), undefined);

  for (const status of ["completed", "cancelled"]) {
    const updated = appointments.map((appointment) => appointment.id === 1 ? { ...appointment, status } : appointment);
    assert.equal(findOverlap(updated, slot), undefined);
  }
});

test("sorts each stylist's schedule and derives end times from duration", () => {
  const { appointments } = sampleDay(today);
  const extra = { ...mayaHaircut, id: 4, service: "style", status: "scheduled" };
  assert.deepEqual(scheduleForStylist([...appointments, extra], "maya").map(({ id }) => id), [1, 4, 3]);
  assert.equal(appointmentEnd(extra), 645);
  assert.equal(slotFitsToday({ ...mayaHaircut, start: 1410 }), true);
  assert.equal(slotFitsToday({ ...mayaHaircut, start: 1411 }), false);
  assert.equal(parseTimeInput("09:45"), 585);
  assert.equal(parseTimeInput("24:00"), null);
});

test("restores today's changes and falls back to the sample schedule for a new day or invalid data", () => {
  const savedDay = sampleDay(today);
  savedDay.appointments[0].status = "completed";
  const stored = JSON.stringify(savedDay);
  assert.deepEqual(restoreDay(stored, today), savedDay);
  assert.deepEqual(restoreDay(stored, "2026-12-15"), sampleDay("2026-12-15"));
  assert.deepEqual(restoreDay("invalid", today), sampleDay(today));
  assert.equal(localDateKey(new Date(2026, 11, 14, 23, 45)), today);

  const invalidDay = sampleDay(today);
  invalidDay.appointments.push({ ...mayaHaircut, id: 4, start: 585, status: "scheduled" });
  assert.deepEqual(restoreDay(JSON.stringify(invalidDay), today), sampleDay(today));
});

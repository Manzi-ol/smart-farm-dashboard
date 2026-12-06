import test from "node:test";
import assert from "node:assert/strict";
import { SEED_PLOTS, addReading, alertFor, average, sortAlertsFirst, summarize } from "../lib/logic.mjs";

test("dry soil is flagged", () => {
  assert.equal(alertFor({ moisture: 20, temp: 25, rain: 5 }), "dry");
});

test("heat is flagged when soil is fine", () => {
  assert.equal(alertFor({ moisture: 40, temp: 36, rain: 5 }), "hot");
});

test("healthy plot is ok", () => {
  assert.equal(alertFor({ moisture: 42, temp: 27, rain: 8 }), "ok");
});

test("average rounds to one decimal", () => {
  assert.equal(average([{ moisture: 20 }, { moisture: 25 }], "moisture"), 22.5);
});

test("addReading appends and caps history", () => {
  const plot = addReading({ ...SEED_PLOTS[0], history: [1, 2, 3] }, { moisture: 33, temp: 30, rain: 4 });
  assert.equal(plot.moisture, 33);
  assert.deepEqual(plot.history, [1, 2, 3, 33]);
});

test("summarize counts alerts", () => {
  const stats = summarize(SEED_PLOTS);
  assert.equal(stats.alerts, 2);
});

test("alerts sort first", () => {
  const first = sortAlertsFirst(SEED_PLOTS)[0];
  assert.notEqual(alertFor(first), "ok");
});

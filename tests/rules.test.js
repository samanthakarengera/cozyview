import test from "node:test";
import assert from "node:assert/strict";

import {
  calculateDueDate,
  canAddPlant,
  getPlantStatus,
  getWateringInterval,
} from "../js/rules.js";

function checkIntervals(cases) {
  for (const [species, light, date, expected] of cases) {
    assert.equal(
      getWateringInterval(species, light, date),
      expected,
      `${species}, ${light}, ${date}`,
    );
  }
}

test("interval: every species uses its base days", () => {
  checkIntervals([
    ["Cactus", "medium", "2027-04-15", 14],
    ["Snake plant", "medium", "2027-04-15", 12],
    ["Monstera", "medium", "2027-04-15", 7],
    ["Pothos", "medium", "2027-04-15", 6],
    ["Fern", "medium", "2027-04-15", 4],
  ]);
});

test("interval: every light factor is applied", () => {
  checkIntervals([
    ["Monstera", "bright", "2027-04-15", 6],
    ["Monstera", "medium", "2027-04-15", 7],
    ["Monstera", "low", "2027-04-15", 9],
  ]);
});

test("interval: both sides of every season boundary", () => {
  checkIntervals([
    ["Monstera", "medium", "2027-02-28", 11],
    ["Monstera", "medium", "2027-03-01", 7],
    ["Monstera", "medium", "2027-05-31", 7],
    ["Monstera", "medium", "2027-06-01", 5],
    ["Monstera", "medium", "2027-08-31", 5],
    ["Monstera", "medium", "2027-09-01", 9],
    ["Monstera", "medium", "2027-11-30", 9],
    ["Monstera", "medium", "2027-12-01", 11],
  ]);
});

test("interval: examples from the specification", () => {
  checkIntervals([
    ["Monstera", "medium", "2026-12-01", 11],
    ["Fern", "bright", "2027-07-15", 2],
    ["Cactus", "low", "2027-01-15", 26],
    ["Pothos", "medium", "2027-07-15", 5],
  ]);
});

test("interval: unknown species, light and invalid dates are rejected", () => {
  assert.throws(() => getWateringInterval("Orchid", "medium", "2027-04-15"), /Unknown species/);
  assert.throws(() => getWateringInterval("Monstera", "direct", "2027-04-15"), /Unknown light/);
  assert.throws(() => getWateringInterval("Monstera", "medium", ""), /YYYY-MM-DD/);
  assert.throws(() => getWateringInterval("Monstera", "medium", "2027-02-29"), /real calendar date/);
});

test("status: both sides of every threshold", () => {
  const cases = [
    ["2026-12-01", "happy"],
    ["2026-12-11", "happy"],
    ["2026-12-12", "thirsty"],
    ["2026-12-14", "thirsty"],
    ["2026-12-15", "wilting"],
  ];

  for (const [today, expected] of cases) {
    assert.equal(getPlantStatus("2026-12-01", 11, today), expected, today);
  }
});

test("due date: daylight saving time and leap year", () => {
  assert.equal(calculateDueDate("2027-03-25", 7), "2027-04-01");
  assert.equal(calculateDueDate("2028-02-25", 11), "2028-03-07");
});

test("status: invalid date and interval are rejected", () => {
  assert.throws(() => getPlantStatus("2027-04-01", 7, "2027-02-30"), /real calendar date/);
  assert.throws(() => getPlantStatus("2027-04-01", 0, "2027-04-08"), /positive integer/);
});

test("windowsill: the limit is 8 plants", () => {
  assert.equal(canAddPlant(0), true);
  assert.equal(canAddPlant(7), true);
  assert.equal(canAddPlant(8), false);
  assert.equal(canAddPlant(9), false);
});

test("windowsill: invalid counts are rejected", () => {
  assert.throws(() => canAddPlant(-1), /non-negative integer/);
  assert.throws(() => canAddPlant(1.5), /non-negative integer/);
});
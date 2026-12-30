import test from "node:test";
import assert from "node:assert/strict";

import { getPlantStatus, getWateringInterval } from "../js/rules.js";
import { loadPlants, savePlants } from "../js/storage.js";

const TODAY = "2026-12-30";
const PLANT = { name: "Ivy", species: "Pothos", light: "low", lastWatered: "2026-12-20" };

function fakeStorage(initialText = null) {
  let text = initialText;
  return {
    getItem: () => text,
    setItem: (key, value) => {
      text = value;
    },
  };
}

function assertExamples(plants) {
  assert.deepEqual(plants.map((plant) => plant.name), ["Monstera", "Fern", "Cactus"]);
}

test("first visit shows one happy, one thirsty and one wilting plant", () => {
  const statuses = loadPlants(fakeStorage(), TODAY).map((plant) => {
    const interval = getWateringInterval(plant.species, plant.light, plant.lastWatered);
    return getPlantStatus(plant.lastWatered, interval, TODAY);
  });

  assert.deepEqual(statuses, ["happy", "thirsty", "wilting"]);
});

test("save and load keep plants and trim names", () => {
  const storage = fakeStorage();

  assert.equal(savePlants(storage, [{ ...PLANT, name: " Ivy " }]), true);
  assert.deepEqual(loadPlants(storage, TODAY), [PLANT]);
});

test("a saved empty list stays empty", () => {
  assert.deepEqual(loadPlants(fakeStorage("[]"), TODAY), []);
});

test("broken data shows the examples", () => {
  const invalidPlant = JSON.stringify([PLANT, { ...PLANT, species: "Orchid" }]);

  for (const text of ["{not json", "{}", "null", invalidPlant]) {
    assertExamples(loadPlants(fakeStorage(text), TODAY));
  }
});

test("a saved list may hold 8 plants, not 9", () => {
  const eight = JSON.stringify(Array(8).fill(PLANT));
  const nine = JSON.stringify(Array(9).fill(PLANT));

  assert.equal(loadPlants(fakeStorage(eight), TODAY).length, 8);
  assertExamples(loadPlants(fakeStorage(nine), TODAY));
});

test("blocked or full storage does not crash", () => {
  const blocked = {
    getItem: () => {
      throw new Error("blocked");
    },
    setItem: () => {
      throw new Error("full");
    },
  };

  assertExamples(loadPlants(blocked, TODAY));
  assert.equal(savePlants(blocked, [PLANT]), false);
});
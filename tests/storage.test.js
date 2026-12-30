import test from "node:test";
import assert from "node:assert/strict";

import { loadPlants, savePlants } from "../js/storage.js";

const TODAY = "2026-12-30";
const VALID_PLANT = {
  name: "Fern",
  species: "Fern",
  light: "medium",
  lastWatered: "2026-12-29",
};

function createFakeStorage(initialEntries = {}) {
  const entries = new Map(Object.entries(initialEntries));

  return {
    getItem(key) {
      return entries.has(key) ? entries.get(key) : null;
    },
    setItem(key, value) {
      entries.set(key, String(value));
    },
  };
}

test("first visit returns valid example plants dated today", () => {
  const plants = loadPlants(createFakeStorage(), TODAY);

  assert.ok(plants.length > 0);
  for (const plant of plants) {
    assert.equal(plant.lastWatered, TODAY);
    assert.deepEqual(
      Object.keys(plant).filter((key) => key !== "lastWatered"),
      ["name", "species", "light"],
    );
  }
});

test("save and load preserve plants and trim names", () => {
  const storage = createFakeStorage();
  const plant = { ...VALID_PLANT, name: "  Fern  ", id: "fern-1" };

  savePlants(storage, [plant]);

  assert.equal(plant.name, "  Fern  ");
  assert.deepEqual(loadPlants(storage, TODAY), [{ ...plant, name: "Fern" }]);
});

test("a saved empty list stays empty", () => {
  const storage = createFakeStorage();

  savePlants(storage, []);

  assert.deepEqual(loadPlants(storage, TODAY), []);
});

test("malformed or non-list saved data returns examples", () => {
  for (const serialized of ["{", JSON.stringify({ plant: VALID_PLANT })]) {
    const storage = createFakeStorage({ "cozy-view-plants": serialized });

    assert.ok(loadPlants(storage, TODAY).length > 0);
  }
});

test("a saved list containing an invalid plant returns examples", () => {
  const storage = createFakeStorage({
    "cozy-view-plants": JSON.stringify([
      VALID_PLANT,
      { ...VALID_PLANT, species: "Orchid" },
    ]),
  });

  const plants = loadPlants(storage, TODAY);

  assert.ok(plants.length > 0);
  assert.ok(plants.every((plant) => plant.lastWatered === TODAY));
});

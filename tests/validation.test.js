import test from "node:test";
import assert from "node:assert/strict";

import { validatePlant } from "../js/validation.js";

const TODAY = "2026-12-30";
const VALID_PLANT = {
  name: "Fern",
  species: "Fern",
  light: "medium",
  lastWatered: "2026-12-29",
};

test("valid plants return no field errors", () => {
  assert.deepEqual(validatePlant(VALID_PLANT, TODAY), {});
});

test("name must contain non-whitespace characters", () => {
  for (const name of ["", "   "]) {
    assert.ok(validatePlant({ ...VALID_PLANT, name }, TODAY).name);
  }

  assert.equal(
    validatePlant({ ...VALID_PLANT, name: " Fern " }, TODAY).name,
    undefined,
  );
});

test("name length allows 30 characters and rejects 31", () => {
  assert.equal(
    validatePlant({ ...VALID_PLANT, name: "a".repeat(30) }, TODAY).name,
    undefined,
  );
  assert.match(
    validatePlant({ ...VALID_PLANT, name: "a".repeat(31) }, TODAY).name,
    /30 characters/,
  );
});

test("species and light must be supported values", () => {
  for (const species of ["Cactus", "Snake plant", "Monstera", "Pothos", "Fern"]) {
    assert.equal(validatePlant({ ...VALID_PLANT, species }, TODAY).species, undefined);
  }
  for (const light of ["bright", "medium", "low"]) {
    assert.equal(validatePlant({ ...VALID_PLANT, light }, TODAY).light, undefined);
  }

  assert.match(
    validatePlant({ ...VALID_PLANT, species: "Orchid" }, TODAY).species,
    /species/,
  );
  assert.match(
    validatePlant({ ...VALID_PLANT, light: "direct" }, TODAY).light,
    /light/,
  );
});

test("last watered date must be a non-empty real YYYY-MM-DD date", () => {
  assert.equal(
    validatePlant({ ...VALID_PLANT, lastWatered: "2024-02-29" }, TODAY).lastWatered,
    undefined,
  );
  assert.match(
    validatePlant({ ...VALID_PLANT, lastWatered: "" }, TODAY).lastWatered,
    /date/,
  );
  assert.match(
    validatePlant({ ...VALID_PLANT, lastWatered: "2027-02-29" }, TODAY).lastWatered,
    /real calendar date/,
  );
  assert.match(
    validatePlant({ ...VALID_PLANT, lastWatered: "2028-02-29" }, TODAY).lastWatered,
    /future/,
  );
  assert.match(
    validatePlant({ ...VALID_PLANT, lastWatered: "2026/12/29" }, TODAY).lastWatered,
    /YYYY-MM-DD/,
  );
});

test("last watered date allows the day before today and today, but not tomorrow", () => {
  assert.equal(
    validatePlant({ ...VALID_PLANT, lastWatered: "2026-12-29" }, TODAY).lastWatered,
    undefined,
  );
  assert.equal(
    validatePlant({ ...VALID_PLANT, lastWatered: TODAY }, TODAY).lastWatered,
    undefined,
  );
  assert.match(
    validatePlant({ ...VALID_PLANT, lastWatered: "2026-12-31" }, TODAY).lastWatered,
    /future/,
  );
});

test("non-object plant input yields an error for every required field", () => {
  assert.deepEqual(validatePlant(null, TODAY), {
    name: "Enter a plant name. ",
    species: "Choose a supported species. ",
    light: "Choose a supported light level. ",
    lastWatered: "Enter a last watered date. ",
  });
});


 test("spaces around a 30 character name are not counted", () => {
  const name = `${"a".repeat(30)} `;
  assert.equal(validatePlant({ ...VALID_PLANT, name }, TODAY).name, undefined);
});
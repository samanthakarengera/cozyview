import { LIGHT_LEVELS, SPECIES, parseDate } from "./rules.js";

export function validatePlant(input, today) {
  const errors = {};
  const plant =
    input && typeof input === "object" && !Array.isArray(input) ? input : {};
  const name = typeof plant.name === "string" ? plant.name.trim() : "";

  if (name.length === 0) {
    errors.name = "Enter a plant name.";
  } else if (name.length > 30) {
    errors.name = "Name must be 30 characters or fewer.";
  }

  if (!SPECIES.includes(plant.species)) {
    errors.species = "Choose a supported species.";
  }

  if (!LIGHT_LEVELS.includes(plant.light)) {
    errors.light = "Choose a supported light level.";
  }

  const dateError = getDateError(plant.lastWatered, today);
  if (dateError) {
    errors.lastWatered = dateError;
  }

  return errors;
}

function getDateError(lastWatered, today) {
  if (!lastWatered) return "Enter a last watered date.";

  try {
    parseDate(lastWatered);
  } catch (error) {
    return `${error.message}.`;
  }

  // YYYY-MM-DD strings sort in the same order as the dates.
  if (lastWatered > today) return "Last watered date cannot be in the future.";

  return "";
}
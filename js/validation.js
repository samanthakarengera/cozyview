const SPECIES = ["Cactus", "Snake plant", "Monstera", "Pothos", "Fern"];
const LIGHT_LEVELS = ["bright", "medium", "low"];

export function validatePlant(input, today) {
  const errors = {};
  const plant =
    input && typeof input === "object" && !Array.isArray(input) ? input : {};

  if (typeof plant.name !== "string" || plant.name.trim().length === 0) {
    errors.name = "Enter a plant name. ";
  } else if (plant.name.length > 30) {
    errors.name = "Name must be 30 characters or fewer.";
  }

  if (!SPECIES.includes(plant.species)) {
    errors.species = "Choose a supported species.";
  }

  if (!LIGHT_LEVELS.includes(plant.light)) {
    errors.light = "Choose a supported light level.";
  }

  const lastWatered = plant.lastWatered;
  const dateParts =
    typeof lastWatered === "string" &&
    /^(\d{4})-(\d{2})-(\d{2})$/.exec(lastWatered);

  if (!lastWatered) {
    errors.lastWatered = "Enter a last watered date.";
  } else if (dateParts) {
    const year = Number(dateParts[1]);
    const month = Number(dateParts[2]);
    const day = Number(dateParts[3]);
    const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const daysInMonth = [
      31,
      leapYear ? 29 : 28,
      31,
      30,
      31,
      30,
      31,
      31,
      30,
      31,
      30,
      31,
    ];

    if (
      year < 1 ||
      month < 1 ||
      month > 12 ||
      day < 1 ||
      day > daysInMonth[month - 1]
    ) {
      errors.lastWatered = "Enter a real calendar date.";
    } else if (lastWatered > today) {
      errors.lastWatered = "Last watered date cannot be in the future.";
    }
  } else {
    errors.lastWatered = "Enter a date in YYYY-MM-DD format.";
  }

  return errors;
}

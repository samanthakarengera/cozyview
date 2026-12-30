const BASE_DAYS = Object.freeze({
  Cactus: 14,
  "Snake plant": 12,
  Monstera: 7,
  Pothos: 6,
  Fern: 4,
});

const LIGHT_FACTORS = Object.freeze({
  bright: 0.8,
  medium: 1,
  low: 1.25,
});

export const SPECIES = Object.freeze(Object.keys(BASE_DAYS));
export const LIGHT_LEVELS = Object.freeze(Object.keys(LIGHT_FACTORS));

const DAY_MS = 24 * 60 * 60 * 1000;
export const MAX_PLANTS = 8;

// Turns "YYYY-MM-DD" into a UTC timestamp, so daylight saving time has no effect.
export function parseDate(date) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new RangeError("Date must use YYYY-MM-DD format");
  }

  const [year, month, day] = date.split("-").map(Number);
  const timestamp = Date.UTC(year, month - 1, day);

  // Date.UTC moves 2027-02-29 to March 1, so compare with the input.
  if (new Date(timestamp).toISOString().slice(0, 10) !== date) {
    throw new RangeError("Date is not a real calendar date");
  }

  return timestamp;
}

function getSeasonFactor(date) {
  const month = new Date(parseDate(date)).getUTCMonth() + 1;

  if (month >= 3 && month <= 5) return 1;
  if (month >= 6 && month <= 8) return 0.75;
  if (month >= 9 && month <= 11) return 1.25;
  return 1.5;
}

export function getWateringInterval(species, light, lastWatered) {
  if (!Object.hasOwn(BASE_DAYS, species)) {
    throw new RangeError("Unknown species");
  }
  if (!Object.hasOwn(LIGHT_FACTORS, light)) {
    throw new RangeError("Unknown light value");
  }

  const interval =
    BASE_DAYS[species] * getSeasonFactor(lastWatered) * LIGHT_FACTORS[light];

  return Math.max(1, Math.round(interval));
}

export function calculateDueDate(lastWatered, interval) {
  if (!Number.isInteger(interval) || interval < 1) {
    throw new RangeError("Interval must be a positive integer");
  }

  const dueDate = parseDate(lastWatered) + interval * DAY_MS;
  return new Date(dueDate).toISOString().slice(0, 10);
}

export function getPlantStatus(lastWatered, interval, today) {
  const dueDate = calculateDueDate(lastWatered, interval);
  const daysAfterDue = (parseDate(today) - parseDate(dueDate)) / DAY_MS;

  if (daysAfterDue < 0) return "happy";
  if (daysAfterDue <= 2) return "thirsty";
  return "wilting";
}

export function canAddPlant(plantCount) {
  if (!Number.isInteger(plantCount) || plantCount < 0) {
    throw new RangeError("Plant count must be a non-negative integer");
  }

  return plantCount < MAX_PLANTS;
}
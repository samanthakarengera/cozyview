import { canAddPlant, getPlantStatus, getWateringInterval } from "./rules.js";
import { validatePlant } from "./validation.js";

const STORAGE_KEY = "cozy-view-plants";
const DAY_MS = 24 * 60 * 60 * 1000;

export function loadPlants(storage, today) {
  try {
    const savedPlants = storage.getItem(STORAGE_KEY);
    if (savedPlants === null) return createExamplePlants(today);

    const plants = JSON.parse(savedPlants);
    if (!isValidList(plants, today)) return createExamplePlants(today);

    return plants.map(trimName);
  } catch {
    // Storage is blocked or the text is not valid JSON.
    return createExamplePlants(today);
  }
}

// Returns false when the browser cannot save, so the UI can show a message.
export function savePlants(storage, plants) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(plants.map(trimName)));
    return true;
  } catch {
    return false;
  }
}

function isValidList(plants, today) {
  if (!Array.isArray(plants)) return false;
  // A list is too long when the last plant could not have been added.
  if (plants.length > 0 && !canAddPlant(plants.length - 1)) return false;

  return plants.every(
    (plant) => Object.keys(validatePlant(plant, today)).length === 0,
  );
}

function trimName(plant) {
  return { ...plant, name: plant.name.trim() };
}

// One plant per status, so a first visitor sees what the app does.
function createExamplePlants(today) {
  return [
    { name: "Monstera", species: "Monstera", light: "medium", lastWatered: today },
    { name: "Fern", species: "Fern", light: "bright", lastWatered: findThirstyDate("Fern", "bright", today) },
    { name: "Cactus", species: "Cactus", light: "bright", lastWatered: subtractDays(today, 60) },
  ];
}

function findThirstyDate(species, light, today) {
  let daysAgo = 0;
  let date = today;

  while (getPlantStatus(date, getWateringInterval(species, light, date), today) === "happy") {
    daysAgo += 1;
    date = subtractDays(today, daysAgo);
  }

  return date;
}

function subtractDays(date, days) {
  return new Date(Date.parse(date) - days * DAY_MS).toISOString().slice(0, 10);
}
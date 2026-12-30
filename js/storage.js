import { validatePlant } from "./validation.js";

const STORAGE_KEY = "cozy-view-plants";
const EXAMPLE_PLANTS = [
  { name: "Monstera", species: "Monstera", light: "medium" },
  { name: "Fern", species: "Fern", light: "bright" },
  { name: "Cactus", species: "Cactus", light: "bright" },
];

export function loadPlants(storage, today) {
  const savedPlants = storage.getItem(STORAGE_KEY);
  if (savedPlants === null) return createExamplePlants(today);

  let plants;
  try {
    plants = JSON.parse(savedPlants);
  } catch (error) {
    if (error instanceof SyntaxError) return createExamplePlants(today);
    throw error;
  }

  if (!Array.isArray(plants)) return createExamplePlants(today);

  const normalizedPlants = [];
  for (const plant of plants) {
    if (Object.keys(validatePlant(plant, today)).length > 0) {
      return createExamplePlants(today);
    }

    normalizedPlants.push({ ...plant, name: plant.name.trim() });
  }

  return normalizedPlants;
}

export function savePlants(storage, plants) {
  const normalizedPlants = plants.map((plant) => ({
    ...plant,
    name: plant.name.trim(),
  }));
  storage.setItem(STORAGE_KEY, JSON.stringify(normalizedPlants));
}

function createExamplePlants(today) {
  return EXAMPLE_PLANTS.map((plant) => ({
    ...plant,
    lastWatered: today,
  }));
}

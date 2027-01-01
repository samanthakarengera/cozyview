import { canAddPlant } from "./rules.js";
import { loadPlants, savePlants } from "./storage.js";
import { validatePlant } from "./validation.js";
import {
  renderPlants,
  setFormMessage,
  setFormMode,
  setStatusMessage,
  updatePlantCount,
} from "./ui.js";

const form = document.querySelector(".plant-form");
const nameInput = form.elements.namedItem("name");
const speciesInput = form.elements.namedItem("species");
const lightInput = form.elements.namedItem("light");
const lastWateredInput = form.elements.namedItem("lastWatered");
const cancelEditButton = document.querySelector("#cancel-edit");

let today = getToday();
let storageUnavailable = false;
const localStorage = getLocalStorage();
let storage = localStorage === null ? null : createStorageAdapter(localStorage);
let plants = loadPlants(storage, today);
let editingIndex = null;
let deleteConfirmationIndex = null;

form.addEventListener("submit", handleFormSubmit);
cancelEditButton.addEventListener("click", cancelEdit);

renderCurrentPlants();
setFormMode(false);
lastWateredInput.value = today;
if (storageUnavailable) {
  setStatusMessage("Browser storage is unavailable. Changes will not persist after you leave this page.");
}

function getToday() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getLocalStorage() {
  try {
    return window.localStorage;
  } catch {
    storageUnavailable = true;
    return null;
  }
}

function createStorageAdapter(localStorage) {
  return {
    getItem(key) {
      try {
        return localStorage.getItem(key);
      } catch (error) {
        storageUnavailable = true;
        throw error;
      }
    },
    setItem(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch (error) {
        storageUnavailable = true;
        throw error;
      }
    },
  };
}

function renderCurrentPlants() {
  today = getToday();
  lastWateredInput.max = today;
  updatePlantCount(plants.length);
  renderPlants(plants, today, deleteConfirmationIndex, {
    water: waterPlant,
    edit: beginEdit,
    requestDelete,
    confirmDelete: deletePlant,
    cancelDelete,
  });
}

function handleFormSubmit(event) {
  event.preventDefault();
  today = getToday();

  const plant = {
    name: nameInput.value.trim(),
    species: speciesInput.value,
    light: lightInput.value,
    lastWatered: lastWateredInput.value,
  };
  const errors = validatePlant(plant, today);
  if (Object.keys(errors).length > 0) {
    setFormMessage(Object.values(errors).join(" "));
    return;
  }

  if (editingIndex === null && !canAddPlant(plants.length)) {
    const message = "Your windowsill is full. Delete a plant before adding another.";
    setFormMessage(message);
    setStatusMessage(message);
    return;
  }

  const nextPlants = plants.slice();
  if (editingIndex === null) {
    nextPlants.push(plant);
  } else {
    nextPlants[editingIndex] = plant;
  }

  deleteConfirmationIndex = null;
  commitPlants(nextPlants, editingIndex === null ? "Plant added." : "Plant updated.");
  resetForm();
}


function waterPlant(index) {
  today = getToday();
  const nextPlants = plants.slice();
  nextPlants[index] = { ...nextPlants[index], lastWatered: today };
  deleteConfirmationIndex = null;
  if (editingIndex === index) lastWateredInput.value = today;
  commitPlants(nextPlants, `${nextPlants[index].name} watered.`);
  focusCardButton(index, "Water");
}

function beginEdit(index) {
  const plant = plants[index];
  if (!plant) return;

  today = getToday();
  editingIndex = index;
  nameInput.value = plant.name;
  speciesInput.value = plant.species;
  lightInput.value = plant.light;
  lastWateredInput.value = plant.lastWatered;
  deleteConfirmationIndex = null;
  setFormMode(true);
  setFormMessage("");
  renderCurrentPlants();
  nameInput.focus();
}

function requestDelete(index) {
  deleteConfirmationIndex = index;
  renderCurrentPlants();
  focusCardButton(index, "Cancel");
}

function deletePlant(index) {
  if (deleteConfirmationIndex !== index) return;

  const removedPlant = plants[index];
  const nextPlants = plants.filter((plant, plantIndex) => plantIndex !== index);
  deleteConfirmationIndex = null;
  if (editingIndex === index) resetForm();
  else if (editingIndex !== null && editingIndex > index) editingIndex -= 1;
  commitPlants(nextPlants, `${removedPlant.name} deleted.`);

  if (plants.length === 0) nameInput.focus();
  else focusCardButton(Math.min(index, plants.length - 1), "Water");
}

function cancelDelete() {
  const index = deleteConfirmationIndex;
  deleteConfirmationIndex = null;
  renderCurrentPlants();
  focusCardButton(index, "Delete");
}

function focusCardButton(index, label) {
  const card = document.querySelectorAll(".plant-card")[index];
  const buttons = Array.from(card?.querySelectorAll("button") ?? []);
  buttons.find((button) => button.textContent === label)?.focus();
}

function cancelEdit() {
  resetForm();
  setFormMessage("");
}

function resetForm() {
  editingIndex = null;
  form.reset();
  lastWateredInput.value = getToday();
  setFormMode(false);
  setFormMessage("");
}

function commitPlants(nextPlants, successMessage) {
  plants = nextPlants;
  renderCurrentPlants();

  const saved = savePlants(storage, plants);
  if (!saved || storageUnavailable) {
    setStatusMessage(
      storageUnavailable
        ? "Browser storage is unavailable. Changes may not persist after you leave this page."
        : "Could not save your changes. They will remain available until you leave this page.",
    );
    return;
  }

  setStatusMessage(successMessage);
}

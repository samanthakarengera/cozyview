import { getPlantStatus, getWateringInterval } from "./rules.js";

const plantGrid = document.querySelector(".plant-grid");
const plantCount = document.querySelector(".plant-count");
const statusMessage = document.querySelector(".status-message");
const formMessage = document.querySelector(".form-message");
const formHeading = document.querySelector("#form-heading");
const formEyebrow = document.querySelector(".plant-form-section .eyebrow");
const formSubmitButton = document.querySelector(".button--submit");
const cancelEditButton = document.querySelector("#cancel-edit");

export function renderPlants(plants, today, deleteConfirmationIndex, handlers) {
  plantGrid.replaceChildren();

  if (plants.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-message";
    emptyMessage.textContent = "Your windowsill is empty. Add a plant to get started.";
    plantGrid.append(emptyMessage);
    return;
  }

  plants.forEach((plant, index) => {
    plantGrid.append(
      createPlantCard(plant, index, today, deleteConfirmationIndex, handlers),
    );
  });
}

export function updatePlantCount(count) {
  plantCount.textContent = `${count} / 8 plants`;
  plantCount.setAttribute("aria-label", `${count} of 8 plants`);
}

export function setStatusMessage(message) {
  statusMessage.textContent = message;
}

export function setFormMessage(message) {
  formMessage.textContent = message;
}

export function setFormMode(isEditing) {
  formHeading.textContent = isEditing ? "Edit plant" : "Add to the windowsill";
  formEyebrow.textContent = isEditing ? "Update plant" : "New plant";
  formSubmitButton.textContent = isEditing ? "Save changes" : "Add plant";
  cancelEditButton.hidden = !isEditing;
}

function createPlantCard(plant, index, today, deleteConfirmationIndex, handlers) {
  const interval = getWateringInterval(plant.species, plant.light, plant.lastWatered);
  const status = getPlantStatus(plant.lastWatered, interval, today);
  const card = document.createElement("article");
  card.className = `plant-card plant-card--${status}`;
  card.setAttribute("aria-label", `${plant.name} plant card`);

  const art = document.createElement("div");
  art.className = "plant-art";
  art.setAttribute("aria-hidden", "true");
  for (const className of [
    "plant-pot",
    "plant-leaf plant-leaf--left",
    "plant-leaf plant-leaf--right",
    "plant-stem",
  ]) {
    const detail = document.createElement("span");
    detail.className = className;
    art.append(detail);
  }

  const details = document.createElement("div");
  details.className = "plant-details";

  const statusLabel = document.createElement("p");
  statusLabel.className = "plant-status";
  statusLabel.textContent = status;

  const name = document.createElement("h3");
  name.textContent = plant.name;

  const list = document.createElement("dl");
  appendDetail(list, "Species", plant.species);
  appendDetail(list, "Light", formatLight(plant.light));
  appendDetail(
    list,
    "Last watered",
    plant.lastWatered === today ? "Today" : plant.lastWatered,
  );

  details.append(statusLabel, name, list);
  card.append(art, details);

  if (index === deleteConfirmationIndex) {
    card.append(createDeleteConfirmation(plant, index, handlers));
  } else {
    card.append(createPlantActions(plant, index, handlers));
  }

  return card;
}

function appendDetail(list, label, value) {
  const row = document.createElement("div");
  const term = document.createElement("dt");
  term.textContent = label;
  const description = document.createElement("dd");
  description.textContent = value;
  row.append(term, description);
  list.append(row);
}

function createPlantActions(plant, index, handlers) {
  const actions = document.createElement("div");
  actions.className = "plant-actions";
  actions.setAttribute("aria-label", `Actions for ${plant.name}`);
  actions.append(
    createButton("Water", "button button--primary", () => handlers.water(index)),
    createButton("Edit", "button button--secondary", () => handlers.edit(index)),
    createButton("Delete", "button button--danger", () => handlers.requestDelete(index)),
  );
  return actions;
}

function createDeleteConfirmation(plant, index, handlers) {
  const confirmation = document.createElement("div");
  confirmation.className = "plant-actions";
  confirmation.setAttribute("role", "group");
  confirmation.setAttribute("aria-label", `Confirm deletion of ${plant.name}`);

  const prompt = document.createElement("p");
  prompt.textContent = `Delete ${plant.name}? This cannot be undone.`;
  confirmation.append(
    prompt,
    createButton("Confirm delete", "button button--danger", () =>
      handlers.confirmDelete(index),
    ),
    createButton("Cancel", "button button--secondary", handlers.cancelDelete),
  );
  return confirmation;
}

function createButton(label, className, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function formatLight(light) {
  return light[0].toUpperCase() + light.slice(1);
}

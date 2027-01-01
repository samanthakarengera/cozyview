import test from "node:test";
import assert from "node:assert/strict";

import { createPlantArt } from "../js/plantArt.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const SPECIES = ["Cactus", "Snake plant", "Monstera", "Pothos", "Fern"];

class FakeSvgElement {
  constructor(namespaceURI, localName) {
    this.namespaceURI = namespaceURI;
    this.localName = localName;
    this.attributes = new Map();
    this.children = [];
  }

  setAttribute(name, value) {
    this.attributes.set(name, String(value));
  }

  getAttribute(name) {
    return this.attributes.has(name) ? this.attributes.get(name) : null;
  }

  append(...elements) {
    this.children.push(...elements);
  }
}

globalThis.document = {
  createElementNS(namespaceURI, localName) {
    return new FakeSvgElement(namespaceURI, localName);
  },
};

function collectElements(element, localName) {
  const matches = element.localName === localName ? [element] : [];
  for (const child of element.children) {
    matches.push(...collectElements(child, localName));
  }
  return matches;
}

test("each supported species returns a distinct inline SVG drawing", () => {
  const drawings = SPECIES.map((species) => createPlantArt(species, "happy"));

  for (const drawing of drawings) {
    assert.equal(drawing.namespaceURI, SVG_NS);
    assert.equal(drawing.localName, "svg");
    assert.ok(collectElements(drawing, "path").length > 0);
    assert.equal(collectElements(drawing, "image").length, 0);
  }

  const silhouettes = drawings.map((drawing) =>
    collectElements(drawing, "path")
      .map((path) => path.getAttribute("d"))
      .join("|"),
  );
  assert.equal(new Set(silhouettes).size, SPECIES.length);
});
function getBendAngles(species, status) {
  return collectElements(createPlantArt(species, status), "g")
    .filter((group) => group.getAttribute("class") === "plant-art__bend")
    .map((group) => {
      const match = /rotate\((-?\d+)/.exec(group.getAttribute("transform") ?? "");
      return match ? Math.abs(Number(match[1])) : 0;
    });
}

test("plant posture follows happy, thirsty, and wilting status", () => {
  for (const species of ["Snake plant", "Monstera", "Pothos", "Fern"]) {
    const happy = getBendAngles(species, "happy");
    const thirsty = getBendAngles(species, "thirsty");
    const wilting = getBendAngles(species, "wilting");

    assert.ok(happy.length > 0, species);
    assert.ok(happy.every((angle) => angle === 0), species);
    assert.ok(thirsty.every((angle) => angle > 0), species);
    assert.ok(wilting.every((angle, index) => angle > thirsty[index]), species);
  }
});

test("a cactus shrinks instead of bending", () => {
  const getTransform = (status) =>
    createPlantArt("Cactus", status).children[0].getAttribute("transform");

  assert.equal(getTransform("happy"), null);
  assert.match(getTransform("thirsty"), /scale\(0\.97\)/);
  assert.match(getTransform("wilting"), /scale\(0\.93\)/);
});

test("only happy plants sway", () => {
  const getCanopyClass = (status) =>
    createPlantArt("Monstera", status).children[0].children[0].getAttribute("class");

  assert.match(getCanopyClass("happy"), /sway/);
  assert.doesNotMatch(getCanopyClass("thirsty"), /sway/);
  assert.doesNotMatch(getCanopyClass("wilting"), /sway/);
});
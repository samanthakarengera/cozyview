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

test("plant posture follows happy, thirsty, and wilting status", () => {
  const happy = createPlantArt("Monstera", "happy");
  const thirsty = createPlantArt("Monstera", "thirsty");
  const wilting = createPlantArt("Monstera", "wilting");

  assert.equal(happy.children[0].getAttribute("transform"), null);
  assert.match(happy.children[0].children[0].getAttribute("class"), /sway/);
  assert.match(thirsty.children[0].getAttribute("transform"), /rotate\(8 /);
  assert.doesNotMatch(thirsty.children[0].children[0].getAttribute("class"), /sway/);
  assert.match(wilting.children[0].getAttribute("transform"), /rotate\(22 /);
  assert.equal(wilting.getAttribute("data-status"), "wilting");
});

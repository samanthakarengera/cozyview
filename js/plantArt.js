import { SPECIES } from "./rules.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const STATUSES = ["happy", "thirsty", "wilting"];

export function createPlantArt(species, status) {
  if (!SPECIES.includes(species)) {
    throw new RangeError("Unknown plant species");
  }
  if (!STATUSES.includes(status)) {
    throw new RangeError("Unknown plant status");
  }

  const svg = createSvgElement("svg", {
    class: "plant-art__svg",
    viewBox: "0 0 240 176",
    width: "240",
    height: "176",
    "aria-hidden": "true",
    "data-species": species,
    "data-status": status,
  });
  const growth = createSvgElement("g", { class: "plant-art__growth" });
  const canopy = createSvgElement("g", {
    class:
      status === "happy"
        ? "plant-art__canopy plant-art__canopy--sway"
        : "plant-art__canopy",
  });

  if (status === "thirsty") {
    growth.setAttribute("transform", "rotate(8 120 145) translate(2 2)");
  } else if (status === "wilting") {
    growth.setAttribute("transform", "rotate(22 120 145) translate(5 8)");
  }

  drawSpecies(species, canopy);
  growth.append(canopy);
  svg.append(growth, createPot());
  return svg;
}

function createSvgElement(name, attributes = {}) {
  const element = document.createElementNS(SVG_NS, name);
  for (const [attribute, value] of Object.entries(attributes)) {
    element.setAttribute(attribute, value);
  }
  return element;
}

function drawPath(parent, path, className) {
  parent.append(createSvgElement("path", { d: path, class: className }));
}

function drawSpecies(species, canopy) {
  if (species === "Cactus") drawCactus(canopy);
  else if (species === "Snake plant") drawSnakePlant(canopy);
  else if (species === "Monstera") drawMonstera(canopy);
  else if (species === "Pothos") drawPothos(canopy);
  else drawFern(canopy);
}

function drawCactus(canopy) {
  drawPath(
    canopy,
    "M103 145 C100 128 100 101 103 72 C105 52 110 42 120 42 C130 42 135 52 137 72 C140 101 140 128 137 145 Z",
    "plant-art__body",
  );
  drawPath(
    canopy,
    "M105 111 C91 111 85 105 85 93 L85 79 M135 96 C149 96 155 90 155 78 L155 69",
    "plant-art__cactus-arm",
  );
  drawPath(canopy, "M113 53 C110 78 111 115 113 137 M120 46 C120 76 120 116 120 140 M127 53 C130 78 129 115 127 137", "plant-art__rib");
}

function drawSnakePlant(canopy) {
  drawPath(canopy, "M116 146 C109 112 78 79 87 30 C108 49 120 78 120 111 C125 74 134 42 151 22 C160 70 142 112 124 146 Z", "plant-art__leaf");
  drawPath(canopy, "M119 146 C103 115 99 76 111 40 C128 74 131 109 124 146 Z", "plant-art__leaf plant-art__leaf--accent");
  drawPath(canopy, "M121 146 C125 105 150 66 174 51 C174 92 151 126 124 147 Z", "plant-art__leaf");
  drawPath(canopy, "M119 146 C91 121 69 102 66 68 C94 81 112 108 122 143 Z", "plant-art__leaf plant-art__leaf--accent");
}

function drawMonstera(canopy) {
  drawPath(canopy, "M119 145 C117 117 108 96 91 75 M121 145 C129 116 144 95 158 76", "plant-art__stem");
  drawPath(canopy, "M116 103 C91 94 72 77 77 48 C98 45 113 58 120 76 C127 56 145 43 165 47 C170 76 151 96 124 105 Z", "plant-art__leaf");
  drawPath(canopy, "M120 74 C98 70 86 55 88 33 C107 32 119 45 123 61 C130 43 147 36 162 42 C159 62 142 74 123 77 Z", "plant-art__leaf plant-art__leaf--accent");
  drawPath(canopy, "M91 55 C103 57 111 64 115 74", "plant-art__cutout");
  drawPath(canopy, "M145 53 C137 59 132 67 128 78", "plant-art__cutout");
  drawPath(canopy, "M115 82 C111 73 109 66 110 60", "plant-art__cutout");
}

function drawPothos(canopy) {
  drawPath(canopy, "M120 145 C108 121 94 95 102 66 C108 46 126 34 144 31 M119 145 C134 118 151 99 153 72 C154 57 148 45 141 36", "plant-art__stem");
  drawPath(canopy, "M104 83 C84 82 73 69 77 53 C91 51 103 61 108 76 C114 60 128 53 141 58 C137 75 123 84 108 85 Z", "plant-art__leaf");
  drawPath(canopy, "M138 56 C119 53 110 40 115 25 C130 24 141 34 143 49 C151 36 164 33 175 40 C170 55 156 61 142 58 Z", "plant-art__leaf plant-art__leaf--accent");
  drawPath(canopy, "M146 98 C128 96 120 83 126 69 C141 70 149 80 151 93 C158 82 171 78 182 85 C178 100 162 104 150 100 Z", "plant-art__leaf");
  drawPath(canopy, "M99 117 C82 115 75 104 81 91 C95 92 102 101 103 113 C111 103 123 101 132 108 C127 121 112 124 102 119 Z", "plant-art__leaf plant-art__leaf--accent");
}

function drawFern(canopy) {
  drawPath(canopy, "M120 145 C105 116 87 79 77 39 M120 145 C120 105 120 63 121 25 M120 145 C136 110 151 75 166 44", "plant-art__stem");
  drawPath(canopy, "M84 67 C71 64 64 58 61 49 C72 48 81 53 87 61 M91 84 C77 82 68 76 64 67 C76 66 86 72 94 79 M100 103 C86 101 78 95 74 86 C86 86 96 91 103 99 M110 123 C97 121 90 115 87 107 C98 107 107 112 113 119", "plant-art__leaflet");
  drawPath(canopy, "M116 53 C104 49 98 42 97 33 C108 34 116 41 119 49 M117 76 C104 72 98 65 98 56 C109 58 116 64 120 72 M118 99 C106 95 100 88 100 79 C111 81 118 87 121 95 M119 122 C108 118 103 112 103 103 C113 105 119 111 121 118", "plant-art__leaflet plant-art__leaflet--accent");
  drawPath(canopy, "M158 66 C171 62 179 56 183 47 C171 47 161 52 155 61 M150 86 C164 82 173 75 177 66 C165 66 155 73 148 81 M141 106 C154 101 163 94 167 85 C155 86 146 92 139 101 M132 125 C145 120 152 114 155 105 C144 106 136 112 130 120", "plant-art__leaflet");
}

function createPot() {
  const pot = createSvgElement("g", { class: "plant-art__pot-group" });
  pot.append(
    createSvgElement("path", {
      class: "plant-art__pot",
      d: "M82 143 H158 L150 174 H90 Z",
    }),
    createSvgElement("rect", {
      class: "plant-art__pot-rim",
      x: "78",
      y: "138",
      width: "84",
      height: "10",
      rx: "4",
    }),
  );
  return pot;
}

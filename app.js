const canvas = document.getElementById("graphCanvas");
const ctx = canvas.getContext("2d");

const functionSelect = document.getElementById("functionSelect");
const functionTitle = document.getElementById("functionTitle");
const functionDescription = document.getElementById("functionDescription");
const propertiesList = document.getElementById("propertiesList");
const valuesTable = document.getElementById("valuesTable");
const downloadBtn = document.getElementById("downloadBtn");
const customControls = document.getElementById("customControls");
const applyCustomBtn = document.getElementById("applyCustomBtn");
const coefA = document.getElementById("coefA");
const coefB = document.getElementById("coefB");
const coefC = document.getElementById("coefC");

const margin = 55;

let customMode = null;

const functions = [
  {
    id: "sqrt",
    name: "y = √(9 - x²)",
    description:
      "Semicircunferencia superior. Permite observar dominio restringido, rango, intersecciones con los ejes y máximo.",
    bounds: { xMin: -5, xMax: 5, yMin: -2, yMax: 5 },
    domain: x => x >= -3 && x <= 3,
    eval: x => Math.sqrt(9 - x * x),
    points: [
      { x: -3, y: 0, label: "(-3, 0)" },
      { x: 3, y: 0, label: "(3, 0)" },
      { x: 0, y: 3, label: "máx (0, 3)" }
    ],
    properties: [
      "Dominio: [-3, 3]",
      "Rango: [0, 3]",
      "Intersecciones con X: (-3, 0) y (3, 0)",
      "Intersección con Y: (0, 3)",
      "Máximo: (0, 3)"
    ]
  },
  {
    id: "cubic",
    name: "y = x³ - 4x",
    description:
      "Función polinómica cúbica. Muestra intersecciones, crecimiento, decrecimiento y puntos extremos locales.",
    bounds: { xMin: -3.5, xMax: 3.5, yMin: -6, yMax: 6 },
    domain: () => true,
    eval: x => x ** 3 - 4 * x,
    points: [
      { x: -2, y: 0, label: "(-2, 0)" },
      { x: 0, y: 0, label: "(0, 0)" },
      { x: 2, y: 0, label: "(2, 0)" },
      {
        x: -2 / Math.sqrt(3),
        y: (-2 / Math.sqrt(3)) ** 3 - 4 * (-2 / Math.sqrt(3)),
        label: "máx local"
      },
      {
        x: 2 / Math.sqrt(3),
        y: (2 / Math.sqrt(3)) ** 3 - 4 * (2 / Math.sqrt(3)),
        label: "mín local"
      }
    ],
    properties: [
      "Dominio: (-∞, ∞)",
      "Rango: (-∞, ∞)",
      "Intersecciones con X: (-2, 0), (0, 0), (2, 0)",
      "Intersección con Y: (0, 0)",
      "Máximo local: x = -2/√3",
      "Mínimo local: x = 2/√3"
    ]
  },
  {
    id: "absolute",
    name: "y = |6 - x|",
    description:
      "Función valor absoluto. Permite identificar forma de V, mínimo, intersecciones y rango.",
    bounds: { xMin: -1, xMax: 9, yMin: -2, yMax: 8 },
    domain: () => true,
    eval: x => Math.abs(6 - x),
    points: [
      { x: 6, y: 0, label: "mín (6, 0)" },
      { x: 0, y: 6, label: "(0, 6)" }
    ],
    properties: [
      "Dominio: (-∞, ∞)",
      "Rango: [0, ∞)",
      "Intersección con X: (6, 0)",
      "Intersección con Y: (0, 6)",
      "Mínimo: (6, 0)"
    ]
  },
  {
    id: "line",
    name: "y = -1/2x + 2",
    description:
      "Función lineal con pendiente negativa. Permite interpretar pendiente e intersecciones.",
    bounds: { xMin: -6, xMax: 6, yMin: -4, yMax: 7 },
    domain: () => true,
    eval: x => -0.5 * x + 2,
    points: [
      { x: 4, y: 0, label: "(4, 0)" },
      { x: 0, y: 2, label: "(0, 2)" }
    ],
    properties: [
      "Dominio: (-∞, ∞)",
      "Rango: (-∞, ∞)",
      "Pendiente: -1/2",
      "Intersección con X: (4, 0)",
      "Intersección con Y: (0, 2)"
    ]
  },
  {
    id: "customLine",
    name: "Recta personalizada: y = ax + b",
    description:
      "Permite graficar una función lineal personalizada modificando los coeficientes a y b.",
    custom: "lineal"
  },
  {
    id: "customQuadratic",
    name: "Parábola personalizada: y = ax² + bx + c",
    description:
      "Permite graficar una función cuadrática personalizada e identificar el vértice.",
    custom: "cuadratica"
  }
];

let currentFunction = functions[0];

function init() {
  functions.forEach(func => {
    const option = document.createElement("option");
    option.value = func.id;
    option.textContent = func.name;
    functionSelect.appendChild(option);
  });

  functionSelect.addEventListener("change", handleFunctionChange);
  applyCustomBtn.addEventListener("click", applyCustomFunction);
  downloadBtn.addEventListener("click", downloadImage);

  draw();
  updateInfo();
}

function handleFunctionChange() {
  const selected = functions.find(func => func.id === functionSelect.value);

  if (selected.custom) {
    customMode = selected.custom;
    customControls.classList.remove("hidden");
    buildCustomFunction();
  } else {
    customMode = null;
    customControls.classList.add("hidden");
    currentFunction = selected;
  }

  draw();
  updateInfo();
}

function applyCustomFunction() {
  buildCustomFunction();
  draw();
  updateInfo();
}

function buildCustomFunction() {
  const a = Number(coefA.value);
  const b = Number(coefB.value);
  const c = Number(coefC.value);

  if (customMode === "lineal") {
    currentFunction = {
      id: "customLineBuild",
      name: `y = ${formatNumber(a)}x + ${formatNumber(b)}`,
      description:
        "Función lineal personalizada. Se usa para observar pendiente, crecimiento o decrecimiento e intersecciones.",
      bounds: { xMin: -10, xMax: 10, yMin: -10, yMax: 10 },
      domain: () => true,
      eval: x => a * x + b,
      points: [
        { x: 0, y: b, label: `(0, ${formatNumber(b)})` }
      ],
      properties: [
        "Dominio: (-∞, ∞)",
        "Rango: (-∞, ∞)",
        `Pendiente: ${formatNumber(a)}`,
        `Intersección con Y: (0, ${formatNumber(b)})`,
        a !== 0 ? `Intersección con X: (${formatNumber(-b / a)}, 0)` : "Intersección con X: no aplica si la recta no cruza el eje X"
      ]
    };
  }

  if (customMode === "cuadratica") {
    const vertexX = a !== 0 ? -b / (2 * a) : 0;
    const vertexY = a !== 0 ? a * vertexX ** 2 + b * vertexX + c : c;
    const type = a > 0 ? "mínimo" : "máximo";

    currentFunction = {
      id: "customQuadraticBuild",
      name: `y = ${formatNumber(a)}x² + ${formatNumber(b)}x + ${formatNumber(c)}`,
      description:
        "Función cuadrática personalizada. Se usa para observar parábolas, vértice, máximo o mínimo.",
      bounds: { xMin: -10, xMax: 10, yMin: -10, yMax: 10 },
      domain: () => true,
      eval: x => a * x ** 2 + b * x + c,
      points: a !== 0 ? [
        { x: vertexX, y: vertexY, label: `${type} (${formatNumber(vertexX)}, ${formatNumber(vertexY)})` },
        { x: 0, y: c, label: `(0, ${formatNumber(c)})` }
      ] : [
        { x: 0, y: c, label: `(0, ${formatNumber(c)})` }
      ],
      properties: [
        "Dominio: (-∞, ∞)",
        a > 0 ? `Rango: [${formatNumber(vertexY)}, ∞)` : a < 0 ? `Rango: (-∞, ${formatNumber(vertexY)}]` : "Rango: depende de la recta generada",
        a !== 0 ? `Vértice: (${formatNumber(vertexX)}, ${formatNumber(vertexY)})` : "No es parábola si a = 0",
        a > 0 ? "La parábola abre hacia arriba" : a < 0 ? "La parábola abre hacia abajo" : "La función se comporta como recta",
        `Intersección con Y: (0, ${formatNumber(c)})`
      ]
    };
  }
}

function draw() {
  const width = canvas.width;
  const height = canvas.height;
  const bounds = currentFunction.bounds;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  drawGrid(bounds, width, height);
  drawAxes(bounds, width, height);
  drawFunction(bounds, width, height);
  drawImportantPoints(bounds, width, height);
  drawTitle();
  updateTable();
}

function drawGrid(bounds, width, height) {
  ctx.save();
  ctx.strokeStyle = "#e8eef7";
  ctx.lineWidth = 1;

  for (let x = Math.ceil(bounds.xMin); x <= Math.floor(bounds.xMax); x++) {
    const sx = toScreenX(x, bounds, width);
    ctx.beginPath();
    ctx.moveTo(sx, margin);
    ctx.lineTo(sx, height - margin);
    ctx.stroke();
  }

  for (let y = Math.ceil(bounds.yMin); y <= Math.floor(bounds.yMax); y++) {
    const sy = toScreenY(y, bounds, height);
    ctx.beginPath();
    ctx.moveTo(margin, sy);
    ctx.lineTo(width - margin, sy);
    ctx.stroke();
  }

  ctx.restore();
}

function drawAxes(bounds, width, height) {
  ctx.save();
  ctx.strokeStyle = "#1f2937";
  ctx.fillStyle = "#1f2937";
  ctx.lineWidth = 2;
  ctx.font = "13px Segoe UI";

  const xAxis = toScreenY(0, bounds, height);
  const yAxis = toScreenX(0, bounds, width);

  ctx.beginPath();
  ctx.moveTo(margin, xAxis);
  ctx.lineTo(width - margin, xAxis);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(yAxis, margin);
  ctx.lineTo(yAxis, height - margin);
  ctx.stroke();

  ctx.fillText("x", width - margin + 15, xAxis + 5);
  ctx.fillText("y", yAxis + 8, margin - 12);

  drawTicks(bounds, width, height, xAxis, yAxis);
  ctx.restore();
}

function drawTicks(bounds, width, height, xAxis, yAxis) {
  for (let x = Math.ceil(bounds.xMin); x <= Math.floor(bounds.xMax); x++) {
    const sx = toScreenX(x, bounds, width);
    ctx.beginPath();
    ctx.moveTo(sx, xAxis - 4);
    ctx.lineTo(sx, xAxis + 4);
    ctx.stroke();

    if (x !== 0) {
      ctx.fillText(String(x), sx - 6, xAxis + 20);
    }
  }

  for (let y = Math.ceil(bounds.yMin); y <= Math.floor(bounds.yMax); y++) {
    const sy = toScreenY(y, bounds, height);
    ctx.beginPath();
    ctx.moveTo(yAxis - 4, sy);
    ctx.lineTo(yAxis + 4, sy);
    ctx.stroke();

    if (y !== 0) {
      ctx.fillText(String(y), yAxis + 8, sy + 4);
    }
  }

  ctx.fillText("0", yAxis + 7, xAxis + 18);
}

function drawFunction(bounds, width, height) {
  ctx.save();
  ctx.strokeStyle = "#2563eb";
  ctx.lineWidth = 3;
  ctx.beginPath();

  const samples = 1400;
  let started = false;

  for (let i = 0; i <= samples; i++) {
    const x = bounds.xMin + ((bounds.xMax - bounds.xMin) * i) / samples;

    if (!currentFunction.domain(x)) {
      started = false;
      continue;
    }

    const y = currentFunction.eval(x);

    if (!Number.isFinite(y)) {
      started = false;
      continue;
    }

    const sx = toScreenX(x, bounds, width);
    const sy = toScreenY(y, bounds, height);

    if (!started) {
      ctx.moveTo(sx, sy);
      started = true;
    } else {
      ctx.lineTo(sx, sy);
    }
  }

  ctx.stroke();
  ctx.restore();
}

function drawImportantPoints(bounds, width, height) {
  ctx.save();
  ctx.fillStyle = "#dc2626";
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.font = "13px Segoe UI";

  currentFunction.points.forEach(point => {
    if (!isInside(point.x, point.y, bounds)) return;

    const sx = toScreenX(point.x, bounds, width);
    const sy = toScreenY(point.y, bounds, height);

    ctx.beginPath();
    ctx.arc(sx, sy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#172033";
    ctx.fillText(point.label, sx + 10, sy - 10);
    ctx.fillStyle = "#dc2626";
  });

  ctx.restore();
}

function drawTitle() {
  ctx.save();
  ctx.fillStyle = "#172033";
  ctx.font = "bold 22px Segoe UI";
  ctx.fillText(currentFunction.name, 22, 34);
  ctx.restore();
}

function updateInfo() {
  functionTitle.textContent = currentFunction.name;
  functionDescription.textContent = currentFunction.description;

  propertiesList.innerHTML = "";
  currentFunction.properties.forEach(property => {
    const li = document.createElement("li");
    li.textContent = property;
    propertiesList.appendChild(li);
  });

  updateTable();
}

function updateTable() {
  valuesTable.innerHTML = "";

  const bounds = currentFunction.bounds;
  const start = Math.ceil(bounds.xMin);
  const end = Math.floor(bounds.xMax);

  for (let x = start; x <= end; x++) {
    const tr = document.createElement("tr");
    const tdX = document.createElement("td");
    const tdY = document.createElement("td");

    tdX.textContent = formatNumber(x);

    if (currentFunction.domain(x)) {
      const y = currentFunction.eval(x);
      tdY.textContent = Number.isFinite(y) ? formatNumber(y) : "No definido";
    } else {
      tdY.textContent = "No definido";
    }

    tr.appendChild(tdX);
    tr.appendChild(tdY);
    valuesTable.appendChild(tr);
  }
}

function downloadImage() {
  const link = document.createElement("a");
  link.download = "grafica-funcion.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function toScreenX(x, bounds, width) {
  const ratio = (x - bounds.xMin) / (bounds.xMax - bounds.xMin);
  return margin + ratio * (width - margin * 2);
}

function toScreenY(y, bounds, height) {
  const ratio = (y - bounds.yMin) / (bounds.yMax - bounds.yMin);
  return height - margin - ratio * (height - margin * 2);
}

function isInside(x, y, bounds) {
  return x >= bounds.xMin && x <= bounds.xMax && y >= bounds.yMin && y <= bounds.yMax;
}

function formatNumber(value) {
  if (!Number.isFinite(value)) return "No definido";

  const rounded = Math.round(value * 1000) / 1000;

  if (Object.is(rounded, -0)) return "0";

  return String(rounded);
}

init();

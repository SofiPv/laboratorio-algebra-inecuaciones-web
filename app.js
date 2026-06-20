const views = {
  numbers: document.getElementById("numbersView"),
  intervals: document.getElementById("intervalsView"),
  inequalities: document.getElementById("inequalitiesView"),
  exam: document.getElementById("examView")
};

const modeButtons = document.querySelectorAll(".mode-btn");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const resetBtn = document.getElementById("resetBtn");

const numberSelect = document.getElementById("numberSelect");
const classifyBtn = document.getElementById("classifyBtn");
const classificationResult = document.getElementById("classificationResult");
const numberTable = document.getElementById("numberTable");

const operationSelect = document.getElementById("operationSelect");
const operationBtn = document.getElementById("operationBtn");
const operationResult = document.getElementById("operationResult");
const operationSteps = document.getElementById("operationSteps");
const intervalCanvas = document.getElementById("intervalCanvas");
const intervalCtx = intervalCanvas.getContext("2d");

const inequalitySelect = document.getElementById("inequalitySelect");
const solveInequalityBtn = document.getElementById("solveInequalityBtn");
const inequalityResult = document.getElementById("inequalityResult");
const inequalitySteps = document.getElementById("inequalitySteps");
const inequalityCanvas = document.getElementById("inequalityCanvas");
const inequalityCtx = inequalityCanvas.getContext("2d");

const examArea = document.getElementById("examArea");
const gradeExamBtn = document.getElementById("gradeExamBtn");
const restartExamBtn = document.getElementById("restartExamBtn");
const examFeedback = document.getElementById("examFeedback");

const storageKey = "algebraInequalitiesProgressV1";
let progress = loadProgress();

const numbers = [
  {
    id: "minus9",
    label: "-9",
    natural: false,
    integer: true,
    rational: true,
    irrational: false,
    explanation: "-9 es entero; todo entero también es racional porque puede escribirse como -9/1."
  },
  {
    id: "minus72",
    label: "-7/2",
    natural: false,
    integer: false,
    rational: true,
    irrational: false,
    explanation: "-7/2 es racional porque está escrito como cociente de enteros."
  },
  {
    id: "five",
    label: "5",
    natural: true,
    integer: true,
    rational: true,
    irrational: false,
    explanation: "5 es natural, entero y racional."
  },
  {
    id: "twothirds",
    label: "2/3",
    natural: false,
    integer: false,
    rational: true,
    irrational: false,
    explanation: "2/3 es racional porque es una fracción entre enteros."
  },
  {
    id: "threeSqrt2",
    label: "3 + √2",
    natural: false,
    integer: false,
    rational: false,
    irrational: true,
    explanation: "√2 es irracional; al sumarle 3, el resultado sigue siendo irracional."
  },
  {
    id: "sqrt16",
    label: "√16",
    natural: true,
    integer: true,
    rational: true,
    irrational: false,
    explanation: "√16 = 4; por lo tanto es natural, entero y racional."
  },
  {
    id: "pi2",
    label: "π²",
    natural: false,
    integer: false,
    rational: false,
    irrational: true,
    explanation: "π² se clasifica como irracional."
  },
  {
    id: "periodic",
    label: "8.131313…",
    natural: false,
    integer: false,
    rational: true,
    irrational: false,
    explanation: "8.131313… es decimal periódico; los decimales periódicos son racionales."
  }
];

const intervals = {
  A: { start: -5, end: 4, startClosed: false, endClosed: false, label: "A = (-5, 4)" },
  B: { start: -3, end: 8, startClosed: true, endClosed: true, label: "B = [-3, 8]" },
  C: { start: -Infinity, end: 2, startClosed: false, endClosed: false, label: "C = (-∞, 2)" },
  D: { start: -1, end: Infinity, startClosed: true, endClosed: false, label: "D = [-1, +∞)" }
};

const operations = {
  union: {
    title: "A ∪ B",
    result: "[-5, 8] visualmente, con -5 abierto: (-5, 8]",
    segments: [{ start: -5, end: 8, startClosed: false, endClosed: true }],
    steps: [
      "A contiene los valores mayores que -5 y menores que 4.",
      "B contiene los valores desde -3 hasta 8, incluyendo ambos extremos.",
      "La unión reúne todos los valores que pertenecen a A o a B.",
      "Resultado: (-5, 8]."
    ]
  },
  intersection: {
    title: "A ∩ B",
    result: "[-3, 4)",
    segments: [{ start: -3, end: 4, startClosed: true, endClosed: false }],
    steps: [
      "La intersección conserva sólo los valores que están en ambos intervalos.",
      "El inicio común es -3, incluido por B y contenido en A.",
      "El final común es 4, pero A no incluye 4.",
      "Resultado: [-3, 4)."
    ]
  },
  difference: {
    title: "A - B",
    result: "(-5, -3)",
    segments: [{ start: -5, end: -3, startClosed: false, endClosed: false }],
    steps: [
      "A - B conserva los valores de A que no pertenecen a B.",
      "B comienza en -3 e incluye ese punto.",
      "La parte de A que queda fuera de B es desde -5 hasta -3.",
      "Resultado: (-5, -3)."
    ]
  },
  cdIntersection: {
    title: "C ∩ D",
    result: "[-1, 2)",
    segments: [{ start: -1, end: 2, startClosed: true, endClosed: false }],
    steps: [
      "C contiene los valores menores que 2.",
      "D contiene los valores desde -1 en adelante.",
      "La intersección conserva los valores que cumplen ambas condiciones.",
      "Resultado: [-1, 2)."
    ]
  }
};

const inequalities = [
  {
    id: "quadratic",
    label: "x² < 6x",
    result: "0 < x < 6",
    segments: [{ start: 0, end: 6, startClosed: false, endClosed: false }],
    steps: [
      "Se pasa todo a un lado: x² - 6x < 0.",
      "Se factoriza: x(x - 6) < 0.",
      "Los puntos críticos son x = 0 y x = 6.",
      "El producto es negativo entre las raíces.",
      "Solución: 0 < x < 6."
    ]
  },
  {
    id: "absolute",
    label: "|x + 9| ≥ 8",
    result: "x ≤ -17 o x ≥ -1",
    segments: [
      { start: -20, end: -17, startClosed: false, endClosed: true, arrowLeft: true },
      { start: -1, end: 12, startClosed: true, endClosed: false, arrowRight: true }
    ],
    steps: [
      "Para |u| ≥ a, se resuelven dos casos: u ≤ -a o u ≥ a.",
      "x + 9 ≤ -8  o  x + 9 ≥ 8.",
      "Primer caso: x ≤ -17.",
      "Segundo caso: x ≥ -1.",
      "Solución: x ≤ -17 o x ≥ -1."
    ]
  },
  {
    id: "examA",
    label: "Solución del reactivo a): -17/2 ≤ x < -4",
    result: "-17/2 ≤ x < -4",
    segments: [{ start: -8.5, end: -4, startClosed: true, endClosed: false }],
    steps: [
      "Este reactivo se conserva como práctica con la solución dada en el examen.",
      "La solución inicia en -17/2, incluido.",
      "La solución termina en -4, no incluido.",
      "Resultado en intervalo: [-17/2, -4)."
    ]
  }
];

const examQuestions = [
  {
    prompt: "¿Cuál de estos números es natural?",
    options: ["-9", "-7/2", "√16", "3 + √2"],
    correct: "√16",
    explanation: "√16 = 4, por eso es natural."
  },
  {
    prompt: "¿Cuál es A ∩ B si A=(-5,4) y B=[-3,8]?",
    options: ["(-5,8]", "[-3,4)", "(-5,-3)", "[-1,2)"],
    correct: "[-3,4)",
    explanation: "La intersección conserva lo que ambos intervalos comparten."
  },
  {
    prompt: "¿Cuál es A - B si A=(-5,4) y B=[-3,8]?",
    options: ["(-5,-3)", "[-3,4)", "(-5,8]", "[-3,8]"],
    correct: "(-5,-3)",
    explanation: "Se conserva la parte de A que no pertenece a B."
  },
  {
    prompt: "¿Cuál es la solución de x² < 6x?",
    options: ["x < 0", "x > 6", "0 < x < 6", "x ≤ -17 o x ≥ -1"],
    correct: "0 < x < 6",
    explanation: "x² - 6x < 0 se factoriza como x(x-6)<0."
  },
  {
    prompt: "¿Cuál es la solución de |x + 9| ≥ 8?",
    options: ["-17 ≤ x ≤ -1", "x ≤ -17 o x ≥ -1", "x ≥ -17", "x < 6"],
    correct: "x ≤ -17 o x ≥ -1",
    explanation: "|u| ≥ a genera dos ramas: u ≤ -a o u ≥ a."
  }
];

function init() {
  modeButtons.forEach(button => {
    button.addEventListener("click", () => setMode(button.dataset.mode));
  });

  classifyBtn.addEventListener("click", classifySelectedNumber);
  operationBtn.addEventListener("click", solveOperation);
  solveInequalityBtn.addEventListener("click", solveInequality);
  gradeExamBtn.addEventListener("click", gradeExam);
  restartExamBtn.addEventListener("click", renderExam);
  resetBtn.addEventListener("click", resetProgress);

  populateNumbers();
  populateInequalities();
  renderExam();
  renderProgress();
  solveOperation();
  solveInequality();

  if (window.MathJax) {
    MathJax.typesetPromise();
  }
}

function setMode(mode) {
  Object.entries(views).forEach(([key, view]) => {
    view.classList.toggle("active-view", key === mode);
  });

  modeButtons.forEach(button => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });
}

function populateNumbers() {
  numbers.forEach(number => {
    const option = document.createElement("option");
    option.value = number.id;
    option.textContent = number.label;
    numberSelect.appendChild(option);
  });

  numberTable.innerHTML = "";

  numbers.forEach(number => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${number.label}</td>
      <td>${mark(number.natural)}</td>
      <td>${mark(number.integer)}</td>
      <td>${mark(number.rational)}</td>
      <td>${mark(number.irrational)}</td>
    `;
    numberTable.appendChild(tr);
  });
}

function classifySelectedNumber() {
  const selected = numbers.find(number => number.id === numberSelect.value);

  classificationResult.className = "feedback success";
  classificationResult.innerHTML = `
    <strong>${selected.label}</strong><br>
    Natural: ${yesNo(selected.natural)}<br>
    Entero: ${yesNo(selected.integer)}<br>
    Racional: ${yesNo(selected.rational)}<br>
    Irracional: ${yesNo(selected.irrational)}<br><br>
    ${selected.explanation}
  `;

  registerAttempt(true);
}

function populateInequalities() {
  inequalities.forEach(inequality => {
    const option = document.createElement("option");
    option.value = inequality.id;
    option.textContent = inequality.label;
    inequalitySelect.appendChild(option);
  });
}

function solveOperation() {
  const op = operations[operationSelect.value];

  operationResult.className = "feedback success";
  operationResult.innerHTML = `<strong>${op.title}</strong><br>Resultado: ${op.result}`;

  operationSteps.innerHTML = "";
  op.steps.forEach(step => {
    const li = document.createElement("li");
    li.textContent = step;
    operationSteps.appendChild(li);
  });

  drawNumberLine(intervalCtx, intervalCanvas, op.segments, -10, 10, op.title);
}

function solveInequality() {
  const selected = inequalities.find(item => item.id === inequalitySelect.value);

  inequalityResult.className = "feedback success";
  inequalityResult.innerHTML = `<strong>${selected.label}</strong><br>Solución: ${selected.result}`;

  inequalitySteps.innerHTML = "";
  selected.steps.forEach(step => {
    const li = document.createElement("li");
    li.textContent = step;
    inequalitySteps.appendChild(li);
  });

  const min = selected.id === "absolute" ? -20 : -10;
  const max = selected.id === "absolute" ? 12 : 10;

  drawNumberLine(inequalityCtx, inequalityCanvas, selected.segments, min, max, selected.label);
}

function drawNumberLine(ctx, canvas, segments, min, max, title) {
  const width = canvas.width;
  const height = canvas.height;
  const y = height / 2;
  const margin = 72;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#152033";
  ctx.font = "bold 18px Segoe UI";
  ctx.fillText(title, 24, 34);

  ctx.strokeStyle = "#152033";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(margin, y);
  ctx.lineTo(width - margin, y);
  ctx.stroke();

  drawArrow(ctx, width - margin, y, "right");
  drawArrow(ctx, margin, y, "left");

  ctx.font = "13px Segoe UI";
  ctx.fillStyle = "#617089";

  const step = chooseTickStep(min, max);

  for (let value = Math.ceil(min / step) * step; value <= max; value += step) {
    const x = toScreen(value, min, max, margin, width);
    ctx.strokeStyle = "#d9e4f2";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y - 48);
    ctx.lineTo(x, y + 48);
    ctx.stroke();

    ctx.strokeStyle = "#152033";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y - 6);
    ctx.lineTo(x, y + 6);
    ctx.stroke();

    ctx.fillText(format(value), x - 10, y + 28);
  }

  segments.forEach(segment => drawSegment(ctx, segment, min, max, margin, width, y));
}

function drawSegment(ctx, segment, min, max, margin, width, y) {
  const start = Math.max(segment.start, min);
  const end = Math.min(segment.end, max);
  const x1 = toScreen(start, min, max, margin, width);
  const x2 = toScreen(end, min, max, margin, width);

  ctx.strokeStyle = "#2563eb";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x2, y);
  ctx.stroke();

  if (segment.arrowLeft) {
    drawArrow(ctx, x1, y, "left", "#2563eb");
  }

  if (segment.arrowRight) {
    drawArrow(ctx, x2, y, "right", "#2563eb");
  }

  drawEndpoint(ctx, x1, y, segment.startClosed, "#2563eb");
  drawEndpoint(ctx, x2, y, segment.endClosed, "#2563eb");
}

function drawEndpoint(ctx, x, y, closed, color) {
  ctx.save();
  ctx.lineWidth = 3;
  ctx.strokeStyle = color;
  ctx.fillStyle = closed ? color : "#ffffff";

  ctx.beginPath();
  ctx.arc(x, y, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawArrow(ctx, x, y, direction, color = "#152033") {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2;

  ctx.beginPath();

  if (direction === "right") {
    ctx.moveTo(x, y);
    ctx.lineTo(x - 12, y - 7);
    ctx.lineTo(x - 12, y + 7);
  } else {
    ctx.moveTo(x, y);
    ctx.lineTo(x + 12, y - 7);
    ctx.lineTo(x + 12, y + 7);
  }

  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function toScreen(value, min, max, margin, width) {
  const ratio = (value - min) / (max - min);
  return margin + ratio * (width - 2 * margin);
}

function chooseTickStep(min, max) {
  const range = max - min;

  if (range <= 12) return 1;
  if (range <= 25) return 2;

  return 5;
}

function renderExam() {
  examArea.innerHTML = "";
  examFeedback.className = "feedback";
  examFeedback.textContent = "Responde todas las preguntas y presiona Calificar.";

  examQuestions.forEach((question, index) => {
    const card = document.createElement("article");
    card.className = "exam-question";

    const options = question.options.map(option => `
      <label>
        <input type="radio" name="exam-${index}" value="${escapeHtml(option)}">
        <span>${option}</span>
      </label>
    `).join("");

    card.innerHTML = `
      <h3>Pregunta ${index + 1}</h3>
      <p>${question.prompt}</p>
      <div class="exam-options">${options}</div>
    `;

    examArea.appendChild(card);
  });
}

function gradeExam() {
  let score = 0;
  const feedback = [];

  examQuestions.forEach((question, index) => {
    const selected = document.querySelector(`input[name="exam-${index}"]:checked`);
    const answer = selected ? selected.value : "";
    const correct = answer === question.correct;

    if (correct) {
      score++;
    }

    feedback.push(`${correct ? "✅" : "❌"} Pregunta ${index + 1}: ${correct ? "correcta" : `respuesta correcta: ${question.correct}`}. ${question.explanation}`);
  });

  const percentage = Math.round((score / examQuestions.length) * 100);

  examFeedback.className = percentage >= 70 ? "feedback success" : "feedback warning";
  examFeedback.innerHTML = `
    Puntaje: <strong>${score}/${examQuestions.length}</strong> (${percentage}%).<br><br>
    ${feedback.join("<br>")}
  `;

  progress.attempts += examQuestions.length;
  progress.correct += score;
  saveProgress();
  renderProgress();
}

function registerAttempt(correct) {
  progress.attempts++;

  if (correct) {
    progress.correct++;
  }

  saveProgress();
  renderProgress();
}

function renderProgress() {
  const percent = progress.attempts === 0 ? 0 : Math.round((progress.correct / progress.attempts) * 100);

  progressText.textContent = progress.attempts === 0
    ? "Sin intentos todavía."
    : `Aciertos: ${progress.correct}/${progress.attempts} (${percent}%).`;

  progressBar.style.width = `${percent}%`;
}

function resetProgress() {
  progress = { attempts: 0, correct: 0 };
  saveProgress();
  renderProgress();
}

function loadProgress() {
  try {
    const saved = localStorage.getItem(storageKey);

    if (!saved) {
      return { attempts: 0, correct: 0 };
    }

    return JSON.parse(saved);
  } catch (error) {
    return { attempts: 0, correct: 0 };
  }
}

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify(progress));
}

function mark(value) {
  return value ? "✓" : "—";
}

function yesNo(value) {
  return value ? "Sí" : "No";
}

function format(value) {
  const rounded = Math.round(value * 1000) / 1000;

  if (Object.is(rounded, -0)) return "0";

  if (rounded === -8.5) return "-17/2";

  return String(rounded);
}

function escapeHtml(text) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

init();

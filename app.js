const axes = {
  REAL: { name: "Realismo científico", description: "Grado en que consideras que la ciencia capta aspectos reales del mundo, aunque sea de forma falible." },
  DEM: { name: "Demarcación", description: "Importancia que das a distinguir ciencia, pseudociencia y charlatanería mediante criterios públicos." },
  HIST: { name: "Historicismo", description: "Peso que das a historia, comunidades, matrices, tradiciones y cambios conceptuales." },
  RAT: { name: "Racionalismo metodológico", description: "Valor que das a coherencia, crítica racional, claridad inferencial y evaluación comparativa." },
  FORM: { name: "Formalización y medición", description: "Importancia que das a precisión conceptual, medición, modelos formales y estructura lógica." },
  EXPL: { name: "Explicación científica", description: "Importancia que das a explicar, no solo predecir, mediante mecanismos, funciones, modelos o estructuras." },
  UNITY: { name: "Unidad e integración", description: "Grado en que exiges compatibilidad entre ciencias sin reducirlas necesariamente a una sola disciplina." },
  VAL: { name: "Valores y objetividad", description: "Modo en que entiendes la objetividad, los valores epistémicos y los controles públicos de error." }
};

const likertQuestions = [
  { id: "q1", axis: "REAL", text: "Las teorías científicas exitosas describen, aunque sea aproximadamente, aspectos reales del mundo." },
  { id: "q2", axis: "REAL", text: "Las entidades no observables postuladas por una teoría pueden ser reales si cumplen un papel explicativo fuerte." },
  { id: "q3", axis: "REAL", text: "El éxito predictivo sostenido de una teoría es una razón importante para creer que capta algo real." },
  { id: "q4", axis: "REAL", reverse: true, text: "Las teorías científicas deberían entenderse solo como instrumentos útiles, sin compromiso con la verdad." },
  { id: "q5", axis: "REAL", reverse: true, text: "Preguntar si una teoría es verdadera suele ser menos importante que preguntar si funciona." },

  { id: "q6", axis: "DEM", text: "Es posible distinguir ciencia de pseudociencia, aunque no exista una regla única y perfecta." },
  { id: "q7", axis: "DEM", text: "Una teoría que se inmuniza frente a toda refutación es epistemológicamente sospechosa." },
  { id: "q8", axis: "DEM", text: "La claridad conceptual es necesaria para que una disciplina sea científicamente seria." },
  { id: "q9", axis: "DEM", text: "Las prácticas científicas deben tener mecanismos públicos de corrección de errores." },
  { id: "q10", axis: "DEM", reverse: true, text: "Si una comunidad considera valiosa una práctica, eso basta para tratarla como conocimiento científico." },

  { id: "q11", axis: "HIST", text: "La historia de la ciencia muestra que los criterios científicos cambian con el tiempo." },
  { id: "q12", axis: "HIST", text: "Los científicos trabajan dentro de tradiciones que condicionan qué ven como problema legítimo." },
  { id: "q13", axis: "HIST", text: "Los cambios científicos importantes no son solo acumulación de datos." },
  { id: "q14", axis: "HIST", text: "Las comunidades científicas influyen en lo que cuenta como evidencia." },
  { id: "q15", axis: "HIST", reverse: true, text: "Para entender la ciencia basta con estudiar su método lógico, no su historia." },

  { id: "q16", axis: "RAT", text: "Aunque la ciencia sea histórica, sus cambios pueden evaluarse racionalmente." },
  { id: "q17", axis: "RAT", text: "Algunas teorías son objetivamente mejores que otras por su poder explicativo y empírico." },
  { id: "q18", axis: "RAT", text: "La coherencia lógica y conceptual es una virtud científica fuerte." },
  { id: "q19", axis: "RAT", text: "La ciencia debe evitar conceptos oscuros o inflados." },
  { id: "q20", axis: "RAT", reverse: true, text: "En ciencia, la creatividad conceptual importa más que la coherencia lógica." },

  { id: "q21", axis: "FORM", text: "La formalización matemática o lógica mejora una teoría cuando aclara sus relaciones internas." },
  { id: "q22", axis: "FORM", text: "Una disciplina madura debería intentar precisar sus conceptos tanto como sea posible." },
  { id: "q23", axis: "FORM", text: "La medición rigurosa es una aspiración central de la ciencia." },
  { id: "q24", axis: "FORM", text: "La ambigüedad conceptual persistente es señal de inmadurez teórica." },
  { id: "q25", axis: "FORM", reverse: true, text: "La formalización suele empobrecer la comprensión de fenómenos complejos." },

  { id: "q26", axis: "EXPL", text: "Explicar científicamente no es solo predecir, sino mostrar relaciones, mecanismos, funciones o estructuras." },
  { id: "q27", axis: "EXPL", text: "Una explicación debe decir por qué ocurre algo, no solo correlacionarlo." },
  { id: "q28", axis: "EXPL", text: "Las explicaciones funcionales pueden ser científicas si son precisas y contrastables." },
  { id: "q29", axis: "EXPL", text: "Las explicaciones mecanicistas son importantes, pero no agotan toda explicación científica." },
  { id: "q30", axis: "EXPL", reverse: true, text: "Una predicción exitosa basta como explicación científica." },

  { id: "q31", axis: "UNITY", text: "Las ciencias deberían ser compatibles entre sí." },
  { id: "q32", axis: "UNITY", text: "La psicología no debería contradecir lo que se sabe en biología, evolución o neurociencia." },
  { id: "q33", axis: "UNITY", text: "No toda ciencia debe reducirse a física para ser legítima." },
  { id: "q34", axis: "UNITY", text: "Las ciencias especiales tienen cierta autonomía conceptual y metodológica." },
  { id: "q35", axis: "UNITY", reverse: true, text: "Cada ciencia puede funcionar con sus propios criterios aunque sean incompatibles con otras ciencias." },

  { id: "q36", axis: "VAL", text: "La ciencia tiene valores epistémicos internos, como precisión, coherencia, simplicidad y fecundidad." },
  { id: "q37", axis: "VAL", text: "La objetividad científica depende más de que otras personas puedan revisar y corregir una investigación que de una neutralidad individual perfecta." },
  { id: "q38", axis: "VAL", text: "Los valores sociales pueden influir en la ciencia sin convertirla necesariamente en pseudociencia." },
  { id: "q39", axis: "VAL", text: "La mala ciencia puede usar lenguaje técnico y aun así estar guiada por intereses no epistémicos." },
  { id: "q40", axis: "VAL", reverse: true, text: "Para ser objetiva, la ciencia debería estar completamente libre de valores." }
];

const forcedQuestions = [
  {
    id: "f1",
    text: "¿Cuál afirmación representa mejor tu idea general de ciencia?",
    options: [
      { label: "La ciencia busca descubrir la estructura real del mundo mediante teorías contrastables.", profiles: { bunge: 7, mosterin: 5, structural: 5 } },
      { label: "La ciencia construye modelos útiles para predecir e intervenir, sin comprometerse demasiado con su verdad.", profiles: { pragmatist: 7, instrumentalist: 7 } },
      { label: "La ciencia funciona dentro de matrices históricas que definen problemas, métodos y soluciones aceptables.", profiles: { kuhn: 8, lakatos: 3 } },
      { label: "La ciencia es una práctica social de producción de conocimiento, influida por instituciones, valores e intereses.", profiles: { constructivist: 7, kuhn: 4 } }
    ]
  },
  {
    id: "f2",
    text: "¿Qué te parece más grave en una teoría?",
    options: [
      { label: "Que no tenga contrastación empírica clara.", profiles: { popper: 8, bunge: 5 } },
      { label: "Que use conceptos oscuros o elásticos.", profiles: { mosterin: 8, bunge: 5 } },
      { label: "Que no produzca nuevos problemas investigables.", profiles: { lakatos: 8, kuhn: 3 } },
      { label: "Que no sea útil para intervenir o resolver problemas.", profiles: { pragmatist: 8, instrumentalist: 4 } }
    ]
  },
  {
    id: "f3",
    text: "¿Qué hace científica a una explicación psicológica?",
    options: [
      { label: "Que identifique mecanismos causales compatibles con biología y neurociencia.", profiles: { bunge: 8 } },
      { label: "Que establezca relaciones funcionales precisas y contrastables.", profiles: { pragmatist: 4, lakatos: 4, bunge: 3 } },
      { label: "Que permita predicciones e intervenciones exitosas.", profiles: { pragmatist: 8, instrumentalist: 4 } },
      { label: "Que se integre en un programa teórico progresivo.", profiles: { lakatos: 8 } }
    ]
  },
  {
    id: "f4",
    text: "¿Cómo deberían manejarse las anomalías empíricas?",
    options: [
      { label: "Una anomalía seria puede bastar para rechazar una teoría si la contradicción es clara.", profiles: { popper: 8 } },
      { label: "Una anomalía obliga a revisar teoría, métodos e hipótesis auxiliares antes de abandonar el programa.", profiles: { lakatos: 8, bunge: 4 } },
      { label: "Las anomalías se comprenden dentro de la matriz disciplinaria que define los problemas legítimos.", profiles: { kuhn: 8 } },
      { label: "Lo importante es si la teoría sigue siendo útil pese a sus anomalías.", profiles: { pragmatist: 7, instrumentalist: 5 } }
    ]
  },
  {
    id: "f5",
    text: "¿Qué papel debería tener la formalización?",
    options: [
      { label: "Es central cuando permite definir conceptos, relaciones y mediciones con precisión.", profiles: { mosterin: 8, bunge: 5, structural: 5 } },
      { label: "Es útil, pero no debe imponerse sobre la riqueza histórica de las prácticas científicas.", profiles: { kuhn: 5, constructivist: 3 } },
      { label: "Debe usarse sobre todo si mejora predicción, intervención o control técnico.", profiles: { pragmatist: 6, instrumentalist: 5 } },
      { label: "Es menos importante que diseñar pruebas severas de refutación.", profiles: { popper: 7 } }
    ]
  },
  {
    id: "f6",
    text: "¿Cuál criterio te parece mejor para distinguir ciencia de pseudociencia?",
    options: [
      { label: "Falsabilidad o exposición real a posibles refutaciones.", profiles: { popper: 8 } },
      { label: "Conceptos claros, mecanismos, evidencia, integración y control público de errores.", profiles: { bunge: 8, mosterin: 5 } },
      { label: "Carácter progresivo o degenerativo de un programa de investigación.", profiles: { lakatos: 8 } },
      { label: "No hay frontera fija; depende de prácticas, comunidades y contextos históricos.", profiles: { kuhn: 5, constructivist: 7 } }
    ]
  },
  {
    id: "f7",
    text: "¿Qué afirmación te convence más sobre la verdad científica?",
    options: [
      { label: "La ciencia busca verdad aproximada sobre un mundo independiente.", profiles: { bunge: 7, mosterin: 5 } },
      { label: "La ciencia conserva sobre todo estructuras y relaciones, aunque cambien las ontologías.", profiles: { structural: 9, mosterin: 3 } },
      { label: "La verdad científica debe entenderse dentro de marcos conceptuales históricos.", profiles: { kuhn: 6, constructivist: 4 } },
      { label: "La verdad importa menos que la capacidad de predicción e intervención.", profiles: { instrumentalist: 8, pragmatist: 6 } }
    ]
  },
  {
    id: "f8",
    text: "¿Cuál imagen de la ciencia te parece más adecuada?",
    options: [
      { label: "Un sistema racional de teorías, datos, modelos y mecanismos integrados.", profiles: { bunge: 8, mosterin: 5 } },
      { label: "Un conjunto de conceptos y teorías que deben analizarse con precisión lógica.", profiles: { mosterin: 8, structural: 3 } },
      { label: "Una secuencia histórica de programas de investigación que compiten y se desarrollan.", profiles: { lakatos: 8, kuhn: 3 } },
      { label: "Una práctica social e histórica sostenida por comunidades, instrumentos y valores.", profiles: { kuhn: 7, constructivist: 5 } }
    ]
  }
];

const profileInfo = {
  bunge: {
    title: "Realismo crítico sistemista",
    authors: "Afinidad alta con Bunge",
    summary: "Tiendes a entender la ciencia como una empresa racional, realista, integradora y exigente en términos de mecanismos, evidencia, claridad y demarcación."
  },
  mosterin: {
    title: "Racionalismo analítico y conceptual",
    authors: "Afinidad alta con Mosterín",
    summary: "Tiendes a valorar la claridad conceptual, la formalización, la estructura lógica de las teorías y la precisión en medición, clasificación y explicación."
  },
  lakatos: {
    title: "Racionalismo histórico de programas de investigación",
    authors: "Afinidad alta con Lakatos",
    summary: "Tiendes a evaluar las teorías como partes de programas de investigación progresivos o degenerativos, no por anomalías aisladas."
  },
  kuhn: {
    title: "Historicismo kuhniano moderado",
    authors: "Afinidad con Kuhn",
    summary: "Tiendes a destacar matrices disciplinarias, comunidades, ejemplares y cambios conceptuales, sin necesariamente caer en relativismo fuerte."
  },
  popper: {
    title: "Racionalismo crítico falsacionista",
    authors: "Afinidad con Popper",
    summary: "Tiendes a valorar la crítica, la exposición a refutaciones y la necesidad de que las teorías asuman riesgo empírico."
  },
  structural: {
    title: "Realismo estructural moderado",
    authors: "Afinidad con realismo estructural",
    summary: "Tiendes a pensar que la ciencia capta sobre todo estructuras, relaciones y dependencias, aunque sus ontologías particulares puedan cambiar."
  },
  pragmatist: {
    title: "Pragmatismo científico e intervencionista",
    authors: "Afinidad con pragmatismo metodológico",
    summary: "Tiendes a valorar la ciencia por su capacidad de resolver problemas, intervenir, orientar prácticas y producir consecuencias efectivas."
  },
  instrumentalist: {
    title: "Instrumentalismo predictivo",
    authors: "Afinidad con instrumentalismo",
    summary: "Tiendes a entender las teorías más como instrumentos predictivos o prácticos que como descripciones verdaderas del mundo."
  },
  constructivist: {
    title: "Constructivismo social moderado",
    authors: "Afinidad con sociología de la ciencia",
    summary: "Tiendes a enfatizar que la ciencia es una práctica social influida por comunidades, instituciones, valores e intereses históricos."
  }
};

const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const quizForm = document.getElementById("quizForm");
const intro = document.getElementById("intro");
const likertContainer = document.getElementById("likertQuestions");
const forcedContainer = document.getElementById("forcedQuestions");
const validationMsg = document.getElementById("validationMsg");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const results = document.getElementById("results");
const axisResults = document.getElementById("axisResults");
const interpretation = document.getElementById("interpretation");
const scoreNote = document.getElementById("scoreNote");
const profileRanking = document.getElementById("profileRanking");
const saveStatus = document.getElementById("saveStatus");
const privacyText = document.getElementById("privacyText");
const privacyFooter = document.getElementById("privacyFooter");
const collectorDisclosure = document.getElementById("collectorDisclosure");
const copyBtn = document.getElementById("copyBtn");
const printBtn = document.getElementById("printBtn");
const againBtn = document.getElementById("againBtn");

const profileKeys = Object.keys(profileInfo);
const PROFILE_AXIS_WEIGHT = 0.72;
const PROFILE_FORCED_WEIGHT = 0.28;
const profileMaxBonuses = Object.fromEntries(profileKeys.map((profile) => [
  profile,
  forcedQuestions.reduce((sum, question) => {
    const bestBonus = Math.max(...question.options.map((option) => option.profiles[profile] || 0));
    return sum + bestBonus;
  }, 0)
]));

const collectorConfig = normalizeCollectorConfig(window.QUIZ_COLLECTOR_CONFIG);
let lastResultText = "";

function normalizeCollectorConfig(config) {
  const endpoint = typeof config?.endpoint === "string" ? config.endpoint.trim() : "";
  const enabled = Boolean(config?.enabled && endpoint);
  return {
    enabled,
    endpoint,
    quizVersion: typeof config?.quizVersion === "string" && config.quizVersion.trim() ? config.quizVersion.trim() : "2026-06-09",
    mode: enabled ? "google-sheets" : "local"
  };
}

function renderLikert() {
  likertContainer.innerHTML = likertQuestions.map((question, index) => {
    const scale = Array.from({ length: 7 }, (_, valueIndex) => {
      const value = valueIndex + 1;
      const label = value === 1 ? "Desac." : value === 4 ? "Medio" : value === 7 ? "Acuerdo" : "";
      return `<label><input type="radio" name="${question.id}" value="${value}" required><strong>${value}</strong><small>${label}</small></label>`;
    }).join("");

    return `
      <article class="question-card" data-question="${question.id}">
        <div class="question-kicker">${index + 1}. ${axes[question.axis].name}</div>
        <p class="question-text">${question.text}</p>
        <div class="scale" role="radiogroup" aria-label="${question.text}">${scale}</div>
      </article>
    `;
  }).join("");
}

function renderForced() {
  forcedContainer.innerHTML = forcedQuestions.map((question, index) => {
    const options = question.options.map((option, optionIndex) => `
      <label>
        <input type="radio" name="${question.id}" value="${optionIndex}" required>
        <span>${option.label}</span>
      </label>
    `).join("");

    return `
      <article class="question-card" data-question="${question.id}">
        <div class="question-kicker">Elección ${index + 1}</div>
        <p class="question-text">${question.text}</p>
        <div class="choice" role="radiogroup" aria-label="${question.text}">${options}</div>
      </article>
    `;
  }).join("");
}

function normalizeMean(values) {
  if (!values.length) return 0;
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  return Math.round(((mean - 1) / 6) * 100);
}

function getAnsweredCount() {
  const total = likertQuestions.length + forcedQuestions.length;
  const answeredLikert = likertQuestions.filter((question) => quizForm.querySelector(`input[name="${question.id}"]:checked`)).length;
  const answeredForced = forcedQuestions.filter((question) => quizForm.querySelector(`input[name="${question.id}"]:checked`)).length;
  return { answered: answeredLikert + answeredForced, total };
}

function updateProgress() {
  const { answered, total } = getAnsweredCount();
  const percentage = Math.round((answered / total) * 100);
  progressText.textContent = `${percentage}% completado (${answered}/${total})`;
  progressFill.style.width = `${percentage}%`;
}

function updateSelectionStates() {
  document.querySelectorAll(".scale label, .choice label").forEach((label) => {
    const input = label.querySelector("input");
    label.classList.toggle("is-selected", Boolean(input?.checked));
  });
}

function clearMissingState() {
  document.querySelectorAll(".question-card.is-missing").forEach((card) => {
    card.classList.remove("is-missing");
  });
}

function roundScore(value) {
  return Math.round(value * 10) / 10;
}

function buildBaseProfileScores(axisScores) {
  return {
    bunge: axisScores.REAL * 0.18 + axisScores.DEM * 0.24 + axisScores.UNITY * 0.20 + axisScores.EXPL * 0.18 + axisScores.RAT * 0.12 + axisScores.FORM * 0.08,
    mosterin: axisScores.RAT * 0.28 + axisScores.FORM * 0.30 + axisScores.DEM * 0.14 + axisScores.REAL * 0.10 + axisScores.VAL * 0.10 + axisScores.EXPL * 0.08,
    lakatos: axisScores.HIST * 0.22 + axisScores.RAT * 0.22 + axisScores.DEM * 0.18 + axisScores.EXPL * 0.16 + axisScores.VAL * 0.12 + axisScores.REAL * 0.10,
    kuhn: axisScores.HIST * 0.42 + axisScores.VAL * 0.18 + axisScores.EXPL * 0.10 + axisScores.RAT * 0.10 + (100 - axisScores.DEM) * 0.10 + (100 - axisScores.FORM) * 0.10,
    popper: axisScores.DEM * 0.34 + axisScores.RAT * 0.20 + axisScores.REAL * 0.12 + axisScores.FORM * 0.10 + (100 - axisScores.HIST) * 0.12 + axisScores.EXPL * 0.12,
    structural: axisScores.REAL * 0.24 + axisScores.FORM * 0.26 + axisScores.RAT * 0.16 + axisScores.HIST * 0.14 + axisScores.VAL * 0.10 + axisScores.EXPL * 0.10,
    pragmatist: axisScores.EXPL * 0.18 + axisScores.VAL * 0.14 + axisScores.HIST * 0.14 + (100 - axisScores.FORM) * 0.16 + (100 - axisScores.REAL) * 0.18 + (100 - axisScores.DEM) * 0.10 + axisScores.UNITY * 0.10,
    instrumentalist: (100 - axisScores.REAL) * 0.40 + (100 - axisScores.DEM) * 0.18 + (100 - axisScores.FORM) * 0.18 + axisScores.EXPL * 0.10 + axisScores.VAL * 0.07 + axisScores.HIST * 0.07,
    constructivist: axisScores.HIST * 0.34 + axisScores.VAL * 0.26 + (100 - axisScores.DEM) * 0.16 + (100 - axisScores.REAL) * 0.14 + (100 - axisScores.RAT) * 0.10
  };
}

function calculateResults() {
  const axisRaw = Object.fromEntries(Object.keys(axes).map((axis) => [axis, []]));

  for (const question of likertQuestions) {
    const selected = quizForm.querySelector(`input[name="${question.id}"]:checked`);
    if (!selected) throw new Error("Faltan preguntas Likert.");

    let value = Number(selected.value);
    if (question.reverse) value = 8 - value;
    axisRaw[question.axis].push(value);
  }

  const axisScores = Object.fromEntries(Object.entries(axisRaw).map(([axis, values]) => [axis, normalizeMean(values)]));
  const baseProfileScores = buildBaseProfileScores(axisScores);
  const forcedProfileRaw = Object.fromEntries(profileKeys.map((profile) => [profile, 0]));

  for (const question of forcedQuestions) {
    const selected = quizForm.querySelector(`input[name="${question.id}"]:checked`);
    if (!selected) throw new Error("Faltan preguntas de elección forzada.");

    const selectedOption = question.options[Number(selected.value)];
    for (const [profile, points] of Object.entries(selectedOption.profiles)) {
      forcedProfileRaw[profile] += points;
    }
  }

  const forcedProfileScores = Object.fromEntries(profileKeys.map((profile) => [
    profile,
    profileMaxBonuses[profile] ? roundScore((forcedProfileRaw[profile] / profileMaxBonuses[profile]) * 100) : 0
  ]));

  const profileScores = Object.fromEntries(profileKeys.map((profile) => [
    profile,
    roundScore(baseProfileScores[profile] * PROFILE_AXIS_WEIGHT + forcedProfileScores[profile] * PROFILE_FORCED_WEIGHT)
  ]));

  const sortedProfiles = Object.entries(profileScores).sort((a, b) => b[1] - a[1]);
  return { axisScores, baseProfileScores, forcedProfileScores, profileScores, sortedProfiles };
}

function level(score) {
  if (score >= 85) return "muy marcada";
  if (score >= 70) return "marcada";
  if (score >= 55) return "bastante presente";
  if (score >= 40) return "intermedia";
  if (score >= 25) return "poco marcada";
  return "muy poco marcada";
}

function buildInterpretationLegacy(axisScores, sortedProfiles) {
  const [topKey, topScore] = sortedProfiles[0];
  const [secondKey, secondScore] = sortedProfiles[1];
  const top = profileInfo[topKey];
  const second = profileInfo[secondKey];
  const gap = roundScore(topScore - secondScore);
  const strongestAxis = Object.entries(axisScores).sort((a, b) => b[1] - a[1])[0];
  const lowestAxis = Object.entries(axisScores).sort((a, b) => a[1] - b[1])[0];

  const cards = [];
  cards.push(`<div class="interpretation-card"><strong>Perfil principal:</strong> ${top.title}. ${top.summary}</div>`);

  if (gap <= 6) {
    cards.push(`<div class="interpretation-card"><strong>Perfil mixto:</strong> tu resultado quedó muy cerca entre ${top.title.toLowerCase()} y ${second.title.toLowerCase()}. Conviene leer ambos perfiles como una combinación, más que como una etiqueta rígida.</div>`);
  } else {
    cards.push(`<div class="interpretation-card"><strong>Perfil secundario:</strong> ${second.title}. Esto sugiere una afinidad complementaria con ${second.authors.toLowerCase()}.</div>`);
  }

  cards.push(`<div class="interpretation-card"><strong>Lectura rápida:</strong> tu eje más alto es ${axes[strongestAxis[0]].name.toLowerCase()} (${strongestAxis[1]}/100) y el más bajo es ${axes[lowestAxis[0]].name.toLowerCase()} (${lowestAxis[1]}/100).</div>`);

  if (axisScores.DEM >= 75 && axisScores.HIST >= 70) {
    cards.push(`<div class="interpretation-card"><strong>Matiz relevante:</strong> combinas demarcación fuerte con sensibilidad histórica. Esto suele acercarse más a Lakatos o a un Kuhn moderado que a un falsacionismo simple.</div>`);
  }
  if (axisScores.REAL >= 75 && axisScores.FORM >= 75) {
    cards.push(`<div class="interpretation-card"><strong>Rasgo filosófico:</strong> tu realismo no aparece como intuición vaga, sino ligado a precisión conceptual, estructura teórica y medición.</div>`);
  }
  if (axisScores.UNITY >= 75 && axisScores.EXPL >= 75) {
    cards.push(`<div class="interpretation-card"><strong>Explicación:</strong> valoras explicaciones integradas entre ciencias, sin reducir necesariamente toda explicación a una sola disciplina.</div>`);
  }
  if (axisScores.VAL >= 70) {
    cards.push(`<div class="interpretation-card"><strong>Objetividad:</strong> pareces entender la objetividad como resultado de controles públicos, valores epistémicos y corrección de errores, no como neutralidad psicológica perfecta.</div>`);
  }

  return cards.join("");
}

function renderResultsLegacy(data) {
  const { axisScores, sortedProfiles } = data;
  const [topKey, topScore] = sortedProfiles[0];
  const top = profileInfo[topKey];
  const roundedMain = Math.round(topScore);
  const scoreGap = roundScore(topScore - sortedProfiles[1][1]);

  document.getElementById("profileTitle").textContent = top.title;
  document.getElementById("mainScore").textContent = roundedMain;
  document.getElementById("profileSummary").textContent = `${top.authors}. ${top.summary}`;
  scoreNote.textContent = scoreGap <= 6
    ? "Afinidad estimada en un perfil mixto o muy cercano a un segundo perfil"
    : "Afinidad estimada con el perfil principal";

  profileRanking.innerHTML = sortedProfiles.slice(0, 3).map(([key, score], index) => `
    <div class="profile-pill">
      <strong>${index + 1}. ${profileInfo[key].title}</strong>
      <span>${Math.round(score)}/100 de afinidad estimada</span>
    </div>
  `).join("");

  axisResults.innerHTML = Object.entries(axes).map(([axis, info]) => {
    const score = axisScores[axis];
    return `
      <div class="axis-row">
        <div class="axis-name">${info.name}<br><small class="muted">${level(score)}</small></div>
        <div class="axis-track" aria-hidden="true"><div class="axis-fill" style="width:${score}%"></div></div>
        <div class="axis-score">${score}</div>
      </div>
    `;
  }).join("");

  interpretation.innerHTML = buildInterpretation(axisScores, sortedProfiles);

  const axisText = Object.entries(axes).map(([axis, info]) => `- ${info.name}: ${axisScores[axis]}/100 (${level(axisScores[axis])})`).join("\n");
  const profilesText = sortedProfiles.slice(0, 4).map(([key, score], index) => `${index + 1}. ${profileInfo[key].title}: ${Math.round(score)}/100`).join("\n");

  lastResultText = `Resultado del cuestionario sobre concepciones filosóficas de la ciencia\n\nPerfil principal: ${top.title}\n${top.authors}\n${top.summary}\nAfinidad estimada: ${roundedMain}/100\n\nPuntajes por eje:\n${axisText}\n\nPerfiles más cercanos:\n${profilesText}\n\nNota: resultado exploratorio, no psicométricamente validado.`;

  quizForm.classList.add("hidden");
  results.classList.remove("hidden");
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

function validateAllAnswered() {
  clearMissingState();
  const { answered, total } = getAnsweredCount();

  if (answered !== total) {
    const missingCount = total - answered;
    validationMsg.textContent = missingCount === 1
      ? "Falta 1 respuesta por completar."
      : `Faltan ${missingCount} respuestas por completar.`;

    const missingLikert = likertQuestions.find((question) => !quizForm.querySelector(`input[name="${question.id}"]:checked`));
    const missingForced = forcedQuestions.find((question) => !quizForm.querySelector(`input[name="${question.id}"]:checked`));
    const missingQuestion = missingLikert || missingForced;
    const missingCard = missingQuestion ? document.querySelector(`[data-question="${missingQuestion.id}"]`) : null;
    missingCard?.classList.add("is-missing");
    missingCard?.scrollIntoView({ behavior: "smooth", block: "center" });
    return false;
  }

  validationMsg.textContent = "";
  return true;
}

function getSelectedAnswers(questions) {
  return Object.fromEntries(questions.map((question) => {
    const selected = quizForm.querySelector(`input[name="${question.id}"]:checked`);
    return [question.id, selected ? Number(selected.value) : null];
  }));
}

function createSubmissionId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `submission-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function buildSubmissionPayload(data) {
  const likertAnswers = getSelectedAnswers(likertQuestions);
  const forcedAnswers = getSelectedAnswers(forcedQuestions);
  const [topKey, topScore] = data.sortedProfiles[0];
  const [secondKey, secondScore] = data.sortedProfiles[1];

  return {
    submittedAt: new Date().toISOString(),
    submissionId: createSubmissionId(),
    quizVersion: collectorConfig.quizVersion,
    collectorMode: collectorConfig.mode,
    topProfile: topKey,
    topScore: Math.round(topScore),
    secondProfile: secondKey,
    secondScore: Math.round(secondScore),
    axisScores: data.axisScores,
    profileScores: data.profileScores,
    likertAnswers,
    forcedAnswers
  };
}

function setSaveStatus(message, state = "") {
  saveStatus.textContent = message;
  saveStatus.classList.remove("is-success", "is-error");
  if (state === "success") saveStatus.classList.add("is-success");
  if (state === "error") saveStatus.classList.add("is-error");
}

async function persistSubmissionLegacy(data) {
  if (!collectorConfig.enabled) {
    setSaveStatus("");
    return;
  }

  const payload = buildSubmissionPayload(data);
  setSaveStatus("Enviando respuestas anónimas a la hoja de cálculo...");

  try {
    await fetch(collectorConfig.endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload)
    });
    setSaveStatus("Las respuestas anónimas se enviaron para su registro.", "success");
  } catch (error) {
    console.error("No se pudo enviar la respuesta anónima:", error);
    setSaveStatus("No se pudieron registrar las respuestas en la hoja, pero tu resultado local sigue disponible.", "error");
  }
}

function updatePrivacyCopyLegacy() {
  if (collectorConfig.enabled) {
    privacyText.textContent = "Las respuestas se calculan en tu navegador y luego se envían de forma anónima a una hoja de Google Sheets. Este sitio no pide nombre ni correo.";
    collectorDisclosure.textContent = "Este sitio está configurado para registrar respuestas anónimas en Google Sheets. No solicita nombre, correo ni otros identificadores directos.";
    privacyFooter.textContent = "Cuestionario divulgativo. Respuestas anónimas con almacenamiento en Google Sheets, sin datos personales directos.";
    return;
  }

  privacyText.textContent = "Las respuestas se calculan en tu navegador. Este sitio no pide correo, no tiene base de datos y no guarda tus respuestas.";
  collectorDisclosure.textContent = "Actualmente este sitio funciona solo en modo local: muestra el resultado, pero no envía respuestas a ningún servidor.";
  privacyFooter.textContent = "Cuestionario divulgativo. Procesamiento local, sin almacenamiento de datos personales.";
}

function buildInterpretation(axisScores, sortedProfiles) {
  const [topKey, topScore] = sortedProfiles[0];
  const [secondKey, secondScore] = sortedProfiles[1];
  const top = profileInfo[topKey];
  const second = profileInfo[secondKey];
  const gap = roundScore(topScore - secondScore);
  const strongestAxis = Object.entries(axisScores).sort((a, b) => b[1] - a[1])[0];
  const lowestAxis = Object.entries(axisScores).sort((a, b) => a[1] - b[1])[0];

  const cards = [];
  cards.push(`<div class="interpretation-card"><strong>Perfil principal estimado:</strong> ${top.title}. ${top.summary}</div>`);

  if (gap <= 6) {
    cards.push(`<div class="interpretation-card"><strong>Perfil mixto:</strong> tu resultado quedó muy cerca entre ${top.title.toLowerCase()} y ${second.title.toLowerCase()}. Conviene leer ambos perfiles como una combinación, más que como una etiqueta rígida.</div>`);
  } else {
    cards.push(`<div class="interpretation-card"><strong>Perfil secundario cercano:</strong> ${second.title}. Esto sugiere una afinidad complementaria con ${second.authors.toLowerCase()}.</div>`);
  }

  cards.push(`<div class="interpretation-card"><strong>Lectura rápida:</strong> el eje más presente en tu resultado es ${axes[strongestAxis[0]].name.toLowerCase()} (${strongestAxis[1]}% de afinidad) y el menos marcado es ${axes[lowestAxis[0]].name.toLowerCase()} (${lowestAxis[1]}%).</div>`);

  if (axisScores.DEM >= 75 && axisScores.HIST >= 70) {
    cards.push(`<div class="interpretation-card"><strong>Matiz relevante:</strong> combinas una demarcación marcada con sensibilidad histórica. Esto suele acercarse más a Lakatos o a un Kuhn moderado que a un falsacionismo simple.</div>`);
  }
  if (axisScores.REAL >= 75 && axisScores.FORM >= 75) {
    cards.push(`<div class="interpretation-card"><strong>Rasgo filosófico:</strong> tu realismo no aparece como intuición vaga, sino ligado a precisión conceptual, estructura teórica y medición.</div>`);
  }
  if (axisScores.UNITY >= 75 && axisScores.EXPL >= 75) {
    cards.push(`<div class="interpretation-card"><strong>Explicación:</strong> valoras explicaciones integradas entre ciencias, sin reducir necesariamente toda explicación a una sola disciplina.</div>`);
  }
  if (axisScores.VAL >= 70) {
    cards.push(`<div class="interpretation-card"><strong>Objetividad:</strong> pareces entender la objetividad como resultado de controles públicos, valores epistémicos y corrección de errores, no como neutralidad psicológica perfecta.</div>`);
  }

  return cards.join("");
}

function renderResults(data) {
  const { axisScores, sortedProfiles } = data;
  const [topKey, topScore] = sortedProfiles[0];
  const top = profileInfo[topKey];
  const roundedMain = Math.round(topScore);
  const scoreGap = roundScore(topScore - sortedProfiles[1][1]);

  document.getElementById("profileTitle").textContent = top.title;
  document.getElementById("mainScore").textContent = roundedMain;
  document.getElementById("profileSummary").textContent = `${top.authors}. ${top.summary}`;
  scoreNote.textContent = scoreGap <= 6
    ? "Estimación descriptiva: perfil mixto o muy cercano a una segunda afinidad"
    : "Estimación descriptiva de afinidad con el perfil principal";

  profileRanking.innerHTML = sortedProfiles.slice(0, 3).map(([key, score], index) => `
    <div class="profile-pill">
      <strong>${index + 1}. ${profileInfo[key].title}</strong>
      <span>${Math.round(score)}% de afinidad estimada</span>
    </div>
  `).join("");

  axisResults.innerHTML = Object.entries(axes).map(([axis, info]) => {
    const score = axisScores[axis];
    return `
      <div class="axis-row">
        <div class="axis-name">${info.name}<br><small class="muted">${level(score)}</small></div>
        <div class="axis-track" aria-hidden="true"><div class="axis-fill" style="width:${score}%"></div></div>
        <div class="axis-score">${score}%</div>
      </div>
    `;
  }).join("");

  interpretation.innerHTML = buildInterpretation(axisScores, sortedProfiles);

  const axisText = Object.entries(axes).map(([axis, info]) => `- ${info.name}: ${axisScores[axis]}% (${level(axisScores[axis])})`).join("\n");
  const profilesText = sortedProfiles.slice(0, 4).map(([key, score], index) => `${index + 1}. ${profileInfo[key].title}: ${Math.round(score)}% de afinidad estimada`).join("\n");

  lastResultText = `Resultado del cuestionario sobre concepciones filosóficas de la ciencia\n\nPerfil principal estimado: ${top.title}\n${top.authors}\n${top.summary}\nAfinidad estimada: ${roundedMain}%\n\nAfinidad por eje:\n${axisText}\n\nPerfiles más cercanos:\n${profilesText}\n\nNota: resultado exploratorio, no psicométricamente validado.`;

  quizForm.classList.add("hidden");
  results.classList.remove("hidden");
  results.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function persistSubmission(data) {
  if (!collectorConfig.enabled) {
    setSaveStatus("");
    return;
  }

  const payload = buildSubmissionPayload(data);
  setSaveStatus("Enviando respuestas anónimas a la hoja de cálculo...");

  try {
    await fetch(collectorConfig.endpoint, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload)
    });
    setSaveStatus("Las respuestas anónimas se enviaron para su registro.", "success");
  } catch (error) {
    console.error("No se pudo enviar la respuesta anónima:", error);
    setSaveStatus("No se pudieron registrar las respuestas en la hoja, pero tu resultado local sigue disponible.", "error");
  }
}

function updatePrivacyCopy() {
  if (collectorConfig.enabled) {
    privacyText.textContent = "Las respuestas se calculan en tu navegador y luego se envían de forma anónima a una hoja de Google Sheets. Este sitio no pide nombre ni correo.";
    collectorDisclosure.textContent = "Este sitio está configurado para registrar respuestas anónimas en Google Sheets. No solicita nombre, correo ni otros identificadores directos.";
    privacyFooter.textContent = "Cuestionario divulgativo. Respuestas anónimas con almacenamiento en Google Sheets, sin datos personales directos.";
    return;
  }

  privacyText.textContent = "Las respuestas se calculan en tu navegador. Este sitio no pide correo, no tiene base de datos y no guarda tus respuestas.";
  collectorDisclosure.textContent = "Actualmente este sitio funciona solo en modo local: muestra el resultado, pero no envía respuestas a ningún servidor.";
  privacyFooter.textContent = "Cuestionario divulgativo. Procesamiento local, sin almacenamiento de datos personales.";
}

renderLikert();
renderForced();
updateSelectionStates();
updatePrivacyCopy();

startBtn.addEventListener("click", () => {
  intro.classList.add("hidden");
  quizForm.classList.remove("hidden");
  quizForm.scrollIntoView({ behavior: "smooth", block: "start" });
});

quizForm.addEventListener("change", () => {
  clearMissingState();
  updateSelectionStates();
  updateProgress();
});

quizForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateAllAnswered()) return;

  const data = calculateResults();
  renderResults(data);
  void persistSubmission(data);
});

resetBtn.addEventListener("click", () => {
  quizForm.reset();
  clearMissingState();
  updateSelectionStates();
  updateProgress();
  validationMsg.textContent = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
});

againBtn.addEventListener("click", () => {
  results.classList.add("hidden");
  intro.classList.remove("hidden");
  quizForm.reset();
  clearMissingState();
  updateSelectionStates();
  updateProgress();
  setSaveStatus("");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(lastResultText);
    copyBtn.textContent = "Resultado copiado";
    setTimeout(() => {
      copyBtn.textContent = "Copiar resultado";
    }, 1800);
  } catch (error) {
    alert("No se pudo copiar automáticamente. Puedes seleccionar el texto del resultado o usar el botón para imprimir o guardar en PDF.");
  }
});

printBtn.addEventListener("click", () => window.print());

updateProgress();

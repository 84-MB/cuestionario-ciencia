const SPREADSHEET_ID = "REEMPLAZAR_CON_EL_ID_DE_TU_HOJA";
const SHEET_NAME = "Responses";
const AXES = ["REAL", "DEM", "HIST", "RAT", "FORM", "EXPL", "UNITY", "VAL"];
const PROFILES = ["bunge", "mosterin", "lakatos", "kuhn", "popper", "structural", "pragmatist", "instrumentalist", "constructivist"];
const HEADERS = [
  "submitted_at",
  "submission_id",
  "quiz_version",
  "collector_mode",
  "top_profile",
  "top_score",
  "second_profile",
  "second_score",
  ...AXES.map((axis) => `axis_${axis}`),
  ...PROFILES.map((profile) => `profile_${profile}`),
  ...Array.from({ length: 40 }, (_, index) => `q${index + 1}`),
  ...Array.from({ length: 8 }, (_, index) => `f${index + 1}`),
  "answers_json"
];

function doGet() {
  return jsonOutput_({
    ok: true,
    service: "cuestionario-ciencia-collector",
    sheetName: SHEET_NAME
  });
}

function doPost(e) {
  try {
    const payload = parsePayload_(e);
    const sheet = getResponsesSheet_();
    ensureHeaders_(sheet);

    const rowObject = flattenPayload_(payload);
    const row = HEADERS.map((header) => rowObject[header] ?? "");
    sheet.appendRow(row);

    return jsonOutput_({ ok: true });
  } catch (error) {
    console.error(error);
    return jsonOutput_({
      ok: false,
      error: String(error)
    });
  }
}

function getResponsesSheet_() {
  if (!SPREADSHEET_ID || SPREADSHEET_ID === "REEMPLAZAR_CON_EL_ID_DE_TU_HOJA") {
    throw new Error("Configura SPREADSHEET_ID antes de desplegar el script.");
  }

  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  return spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
}

function ensureHeaders_(sheet) {
  const currentHeaders = sheet
    .getRange(1, 1, 1, HEADERS.length)
    .getValues()[0]
    .map((value) => String(value || "").trim());

  const mustRewrite = currentHeaders.every((value) => value === "") ||
    currentHeaders.length !== HEADERS.length ||
    HEADERS.some((header, index) => currentHeaders[index] !== header);

  if (!mustRewrite) return;

  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.setFrozenRows(1);
}

function flattenPayload_(payload) {
  const row = {
    submitted_at: payload.submittedAt || new Date().toISOString(),
    submission_id: payload.submissionId || Utilities.getUuid(),
    quiz_version: payload.quizVersion || "",
    collector_mode: payload.collectorMode || "google-sheets",
    top_profile: payload.topProfile || "",
    top_score: toNumber_(payload.topScore),
    second_profile: payload.secondProfile || "",
    second_score: toNumber_(payload.secondScore),
    answers_json: JSON.stringify(payload)
  };

  AXES.forEach((axis) => {
    row[`axis_${axis}`] = toNumber_(payload.axisScores?.[axis]);
  });

  PROFILES.forEach((profile) => {
    row[`profile_${profile}`] = toNumber_(payload.profileScores?.[profile]);
  });

  for (let index = 1; index <= 40; index += 1) {
    row[`q${index}`] = toNumber_(payload.likertAnswers?.[`q${index}`]);
  }

  for (let index = 1; index <= 8; index += 1) {
    row[`f${index}`] = toNumber_(payload.forcedAnswers?.[`f${index}`]);
  }

  return row;
}

function parsePayload_(e) {
  const body = e?.postData?.contents;
  if (!body) throw new Error("No se recibió contenido en la solicitud.");
  return JSON.parse(body);
}

function toNumber_(value) {
  if (value === null || value === undefined || value === "") return "";
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : "";
}

function jsonOutput_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

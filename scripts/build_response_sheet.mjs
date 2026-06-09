import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputDir = path.resolve("outputs", "collector");
const outputPath = path.join(outputDir, "cuestionario-ciencia-respuestas.xlsx");

const axes = ["REAL", "DEM", "HIST", "RAT", "FORM", "EXPL", "UNITY", "VAL"];
const profiles = ["bunge", "mosterin", "lakatos", "kuhn", "popper", "structural", "pragmatist", "instrumentalist", "constructivist"];

const headers = [
  "submitted_at",
  "submission_id",
  "quiz_version",
  "collector_mode",
  "top_profile",
  "top_score",
  "second_profile",
  "second_score",
  ...axes.map((axis) => `axis_${axis}`),
  ...profiles.map((profile) => `profile_${profile}`),
  ...Array.from({ length: 40 }, (_, index) => `q${index + 1}`),
  ...Array.from({ length: 8 }, (_, index) => `f${index + 1}`),
  "answers_json"
];

const workbook = Workbook.create();

const responses = workbook.worksheets.add("Responses");
responses.showGridLines = false;
responses.freezePanes.freezeRows(1);
responses.getRange(`A1:${columnName(headers.length)}1`).values = [headers];
responses.getRange(`A1:${columnName(headers.length)}1`).format = {
  fill: "#1F5F8B",
  font: { bold: true, color: "#FFFFFF" },
  borders: { preset: "all", style: "thin", color: "#D6E9F5" }
};
responses.getRange(`A2:${columnName(headers.length)}200`).format = {
  borders: { preset: "all", style: "thin", color: "#E8F2F8" }
};
responses.getRange("A:A").format.columnWidth = 24;
responses.getRange("B:B").format.columnWidth = 18;
responses.getRange("C:D").format.columnWidth = 16;
responses.getRange("E:G").format.columnWidth = 18;
responses.getRange("H:H").format.columnWidth = 14;
responses.getRange("I:X").format.columnWidth = 12;
responses.getRange("Y:AM").format.columnWidth = 14;
responses.getRange("AN:BU").format.columnWidth = 8;
responses.getRange("BV:CC").format.columnWidth = 8;
responses.getRange("CD:CD").format.columnWidth = 32;
responses.getRange("A:A").format.numberFormat = "yyyy-mm-dd hh:mm:ss";
responses.getRange("F:H").format.numberFormat = "0";
responses.getRange("I:CC").format.numberFormat = "0";
responses.getRange("CD:CD").format.wrapText = true;

const notes = workbook.worksheets.add("README");
notes.showGridLines = false;
notes.getRange("A1:F2").merge();
notes.getRange("A1").values = [["Cuestionario Ciencia - Registro de respuestas"]];
notes.getRange("A1:F2").format = {
  fill: "#DDF0FB",
  font: { bold: true, color: "#16324A", size: 16 }
};
notes.getRange("A4:A12").values = [
  ["Propósito"],
  ["La pestaña Responses recibe una fila por envío anónimo del cuestionario."],
  ["Campos clave"],
  ["submitted_at: fecha y hora ISO del envío."],
  ["submission_id: identificador aleatorio del envío."],
  ["axis_* y profile_*: puntajes ya calculados por el cuestionario."],
  ["q1..q40 y f1..f8: respuestas originales."],
  ["answers_json: respaldo compacto de todo el envío para depuración."],
  ["Privacidad"]
];
notes.getRange("B4:B12").values = [
  [""],
  [""],
  [""],
  [""],
  [""],
  [""],
  [""],
  [""],
  ["No guardes nombre, correo ni datos sensibles si quieres mantener el flujo anónimo."]
];
notes.getRange("A4:A12").format = {
  font: { bold: true, color: "#16324A" }
};
notes.getRange("A4:B12").format = {
  borders: { preset: "all", style: "thin", color: "#D6E9F5" }
};
notes.getRange("A:F").format.columnWidth = 22;
notes.getRange("B:B").format.wrapText = true;

await fs.mkdir(outputDir, { recursive: true });
const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(outputPath);

console.log(outputPath);

function columnName(index) {
  let value = index;
  let name = "";
  while (value > 0) {
    const remainder = (value - 1) % 26;
    name = String.fromCharCode(65 + remainder) + name;
    value = Math.floor((value - 1) / 26);
  }
  return name;
}

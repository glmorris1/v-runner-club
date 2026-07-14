const SPREADSHEET_ID = "1NVamgOBkDBRaaVQ3DktOpY40w_-lnLci";
const SHEET_NAME = "Inscripciones";
const DRIVE_FOLDER_NAME = "V-Runner Club Comprobantes";
const HEADERS = [
  "Timestamp",
  "Folio",
  "Carrera",
  "Nombre completo",
  "Edad",
  "Ciudad/Estado",
  "Correo electrónico",
  "Teléfono",
  "Dirección completa",
  "Comprobante URL",
  "Comprobante archivo",
  "Estado",
  "User Agent",
];

function doPost(e) {
  const values = e.parameter || {};

  if (values.website) {
    return jsonResponse({ ok: true, ignored: true });
  }

  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  if (!sheet) {
    throw new Error("Sheet not found: " + SHEET_NAME);
  }

  ensureHeaders(sheet);

  const folio = nextFolio(sheet);
  const file = savePaymentProof(values, folio);

  sheet.appendRow([
    new Date(),
    folio,
    values.race || "Orgullo Sonorense 5K 2026",
    values.fullName || "",
    values.age || "",
    values.cityState || "",
    values.email || "",
    values.phone || "",
    values.address || "",
    file.url,
    file.name,
    "Nueva",
    values.userAgent || "",
  ]);

  return jsonResponse({ ok: true, folio: folio, proofUrl: file.url });
}

function ensureHeaders(sheet) {
  const firstRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  const hasHeader = firstRow.some(function (cell) {
    return String(cell || "").trim();
  });

  if (!hasHeader) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  }
}

function nextFolio(sheet) {
  const rowCount = Math.max(sheet.getLastRow() - 1, 0);
  return "VR-SON-" + String(rowCount + 1).padStart(4, "0");
}

function savePaymentProof(values, folio) {
  if (!values.fileData) {
    return { name: "", url: "" };
  }

  const folder = getOrCreateFolder(DRIVE_FOLDER_NAME);
  const safeName = sanitizeFileName(values.fileName || "comprobante.jpg");
  const mimeType = values.fileMime || "application/octet-stream";
  const blob = Utilities.newBlob(Utilities.base64Decode(values.fileData), mimeType, folio + "-" + safeName);
  const file = folder.createFile(blob);

  return { name: file.getName(), url: file.getUrl() };
}

function getOrCreateFolder(name) {
  const folders = DriveApp.getFoldersByName(name);
  if (folders.hasNext()) {
    return folders.next();
  }
  return DriveApp.createFolder(name);
}

function sanitizeFileName(name) {
  return String(name).replace(/[^a-zA-Z0-9._-]/g, "-").slice(0, 120);
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Google Apps Script backend for the Blood Donation Portal.
 * Paste this entire file into Extensions -> Apps Script in your Google Sheet.
 */

const SHEET_NAME = "Donors";
const HEADERS = [
  "Timestamp",
  "Full Name",
  "Phone",
  "Age",
  "Blood Group",
  "Email",
  "Weight (kg)",
  "Height (cm)",
  "Donated Before",
  "Certificate"
];

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }

  return sheet;
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

// Save a new donor registration
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();

    sheet.appendRow([
      data.timestamp || new Date().toLocaleString(),
      data.fullName || "",
      data.phone || "",
      data.age || "",
      data.bloodGroup || "",
      data.email || "",
      data.weight || "",
      data.height || "",
      data.donatedBefore || "",
      data.certificate || ""
    ]);

    return jsonResponse({ status: "success", message: "Donor saved" });
  } catch (err) {
    return jsonResponse({ status: "error", message: err.toString() });
  } finally {
    lock.releaseLock();
  }
}

// Return all registered donors (newest first)
function doGet() {
  try {
    const sheet = getOrCreateSheet();
    const values = sheet.getDataRange().getValues();

    if (values.length <= 1) {
      return jsonResponse({ status: "success", donors: [] });
    }

    const donors = values.slice(1).reverse().map((row) => ({
      timestamp: row[0],
      fullName: row[1],
      phone: String(row[2]),
      age: row[3],
      bloodGroup: row[4],
      email: row[5],
      weight: row[6],
      height: row[7],
      donatedBefore: row[8],
      certificate: row[9]
    }));

    return jsonResponse({ status: "success", donors: donors });
  } catch (err) {
    return jsonResponse({ status: "error", message: err.toString() });
  }
}

/**
 * Apocalypsis School of Theology — Google Docs text reader for GitHub Pages.
 * Deploy as a Web App: Execute as ME; Who has access: ANYONE.
 * Only document IDs in ALLOWED_DOCUMENT_IDS are exposed through this endpoint.
 */
const ALLOWED_DOCUMENT_IDS = [
  "1wmb8S8QwENLc50tGofu8hwadj6zKmFS4z3QTEm9hgAE",
  "1BfcJERBH10cQU5rogiI-6dvFVBKYk_EygSmlI49CAsw",
  "1QIT24RHEZ-dfQ9kPM3YuJItwzeNO30Wegac8AFxlAoQ",
  "1FxRrTEQ1ScvMXgJSohYDnS6BpXTZHcr-UVw6mViWZFk"
];

function doGet(e) {
  const params = (e && e.parameter) ? e.parameter : {};
  const documentId = String(params.document || "").trim();
  const callback = String(params.callback || "").trim();
  let result;

  try {
    if (!documentId || ALLOWED_DOCUMENT_IDS.indexOf(documentId) === -1) {
      throw new Error("This document is not on the school's approved reading list.");
    }

    const doc = DocumentApp.openById(documentId);
    result = {
      id: documentId,
      title: doc.getName(),
      text: doc.getBody().getText()
    };
  } catch (error) {
    result = {
      error: true,
      message: error && error.message ? error.message : "The document could not be read."
    };
  }

  const json = JSON.stringify(result).replace(/</g, "\\u003c");
  if (callback) {
    if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(callback)) {
      return ContentService.createTextOutput("Invalid callback name.")
        .setMimeType(ContentService.MimeType.TEXT);
    }
    return ContentService.createTextOutput(callback + "(" + json + ");")
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * ATLAS CAPTURE CRM - GOOGLE APPS SCRIPT WEBHOOK
 * 
 * Skrip ini dipasang di Google Apps Script (Extensions -> Apps Script pada Google Spreadsheet)
 * untuk menangani:
 * 1. Upload file (KTP / Proof of Bank Account) langsung ke folder Google Drive
 * 2. Menambahkan data bisnis baru ke tab SDR yang sesuai di Google Spreadsheet
 * 
 * FOLDER ID GOOGLE DRIVE: 1-7OgiIGspNru-Vf7QyhnFtG6lOovh7JM
 * SPREADSHEET ID: 1pe0ONg-t_Kqe6jnSkGFc1ztrq6dbQXHa3k_Mec2_-2I
 */

const DRIVE_FOLDER_ID = "1-7OgiIGspNru-Vf7QyhnFtG6lOovh7JM";

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return responseJson({ success: false, error: "No post data received" }, 400);
    }

    var contents = e.postData.contents;
    var data = JSON.parse(contents);

    // ACTION 1: UPLOAD FILE KE GOOGLE DRIVE
    if (data.action === "upload" || (data.filename && data.base64Data && !data.row)) {
      var uploadResult = saveFileToDrive(data);
      return responseJson(uploadResult);
    }

    // ACTION 2: SIMPAN BISNIS & FILE SEKALIGUS
    if (data.action === "save_business" || (data.business && data.targetTab)) {
      var idCardDriveUrl = "";
      var bankProofDriveUrl = "";

      // Upload KTP jika dikirim
      if (data.idDocBase64 && data.idDocName) {
        var idRes = saveFileToDrive({
          filename: data.idDocName,
          base64Data: data.idDocBase64,
          mimeType: data.idDocMimeType || "image/jpeg",
          prefix: (data.business.name || "Business") + "_KTP"
        });
        if (idRes.success) idCardDriveUrl = idRes.fileUrl;
      }

      // Upload Bukti Rekening jika dikirim
      if (data.bankProofBase64 && data.bankProofName) {
        var bankRes = saveFileToDrive({
          filename: data.bankProofName,
          base64Data: data.bankProofBase64,
          mimeType: data.bankProofMimeType || "image/jpeg",
          prefix: (data.business.name || "Business") + "_BankProof"
        });
        if (bankRes.success) bankProofDriveUrl = bankRes.fileUrl;
      }

      // Perbarui kolom link di row jika ada URL file baru
      var row = data.row || [];
      if (idCardDriveUrl && row.length >= 18) {
        row[17] = idCardDriveUrl; // Kolom ke-18: ID Card Link
      }

      // Tambahkan ke sheet
      var targetTab = data.targetTab || "Ariel";
      var appendResult = appendRowToSheet(targetTab, row);

      return responseJson({
        success: true,
        message: "Business and files saved successfully",
        idCardDriveUrl: idCardDriveUrl,
        bankProofDriveUrl: bankProofDriveUrl,
        appendResult: appendResult
      });
    }

    // ACTION 3: APPEND ROW BIASA
    if (data.row && data.targetTab) {
      var res = appendRowToSheet(data.targetTab, data.row);
      return responseJson(res);
    }

    return responseJson({ success: true, message: "Webhook ping received" });

  } catch (err) {
    return responseJson({ success: false, error: err.toString() }, 500);
  }
}

/**
 * Menyimpan file Base64 ke folder Google Drive
 */
function saveFileToDrive(fileData) {
  try {
    var folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);
    var base64String = fileData.base64Data.replace(/^data:[^;]+;base64,/, "");
    var decoded = Utilities.base64Decode(base64String);

    var prefix = fileData.prefix ? (fileData.prefix + "_") : "";
    var finalFilename = prefix + (fileData.filename || "upload.jpg");
    var mimeType = fileData.mimeType || "image/jpeg";

    var blob = Utilities.newBlob(decoded, mimeType, finalFilename);
    var file = folder.createFile(blob);

    // Atur izin agar file dapat diakses/dilihat
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

    return {
      success: true,
      fileId: file.getId(),
      filename: file.getName(),
      fileUrl: file.getUrl(),
      downloadUrl: "https://drive.google.com/uc?id=" + file.getId() + "&export=download",
      driveFolderUrl: "https://drive.google.com/drive/folders/" + DRIVE_FOLDER_ID
    };
  } catch (e) {
    return {
      success: false,
      error: "Failed to save file to Drive: " + e.toString()
    };
  }
}

/**
 * Menambahkan row ke Google Spreadsheet pada tab yang sesuai
 */
function appendRowToSheet(tabName, rowData) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(tabName);
    if (!sheet) {
      sheet = ss.insertSheet(tabName);
    }
    sheet.appendRow(rowData);
    return { success: true, tab: tabName, rowAppended: rowData };
  } catch (e) {
    return { success: false, error: "Failed to append to sheet: " + e.toString() };
  }
}

function doGet(e) {
  return responseJson({
    status: "ok",
    service: "Atlas Capture CRM Drive & Sheet Webhook",
    folderId: DRIVE_FOLDER_ID,
    folderUrl: "https://drive.google.com/drive/folders/" + DRIVE_FOLDER_ID,
    timestamp: new Date().toISOString()
  });
}

function responseJson(data, code) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

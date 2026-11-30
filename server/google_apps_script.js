/**
 * ATLAS CAPTURE CRM - GOOGLE APPS SCRIPT WEBHOOK
 * 
 * Skrip ini dipasang di Google Apps Script (Extensions -> Apps Script pada Google Spreadsheet)
 * untuk menangani:
 * 1. Upload file (KTP / Proof of Bank Account) langsung ke folder Google Drive
 * 2. Menambahkan data bisnis baru ke tab SDR yang sesuai di Google Spreadsheet
 * 3. MENGHAPUS data bisnis dari Google Spreadsheet jika dihapus di CRM (bidirectional delete)
 * 4. Mengambil seluruh data bisnis aktif dari semua tab SDR (bidirectional sync)
 * 
 * FOLDER ID GOOGLE DRIVE: 1-7OgiIGspNru-Vf7QyhnFtG6lOovh7JM
 * SPREADSHEET ID: 1pe0ONg-t_Kqe6jnSkGFc1ztrq6dbQXHa3k_Mec2_-2I
 */

const DRIVE_FOLDER_ID = "1-7OgiIGspNru-Vf7QyhnFtG6lOovh7JM";
const SDR_TABS = ["Ariel", "Billy", "Hendra", "Irwan", "Markus", "RIki", "Reksi", "Sefti", "Wahyu"];

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return responseJson({ success: false, error: "No post data received" }, 400);
    }

    var contents = e.postData.contents;
    var data = {};
    try {
      data = JSON.parse(contents);
    } catch (parseErr) {
      return responseJson({ success: false, error: "Invalid JSON body: " + parseErr.toString() }, 400);
    }

    // ACTION 1: HAPUS BISNIS DARI GOOGLE SPREADSHEET (DELETE)
    if (data.action === "delete_business" || data.action === "delete") {
      var delResult = deleteBusinessFromSheet(data.businessName || data.name, data.targetTab || data.sdr);
      return responseJson(delResult);
    }

    // ACTION 2: GET SEMUA BISNIS DARI SHEET (SYNC)
    if (data.action === "get_businesses" || data.action === "sync") {
      var syncResult = getAllBusinessesFromSheet();
      return responseJson(syncResult);
    }

    // ACTION 3: UPLOAD FILE KE GOOGLE DRIVE
    if (data.action === "upload" || (data.filename && data.base64Data && !data.row)) {
      var uploadResult = saveFileToDrive(data);
      return responseJson(uploadResult);
    }

    // ACTION 4: SIMPAN BISNIS & FILE SEKALIGUS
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

    // ACTION 5: APPEND ROW BIASA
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
 * Menghapus row bisnis dari Google Spreadsheet berdasarkan nama bisnis
 */
function deleteBusinessFromSheet(businessName, targetTab) {
  if (!businessName) {
    return { success: false, error: "businessName is required to delete" };
  }

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var normalizedTarget = String(businessName).trim().toLowerCase();
    var deletedCount = 0;
    var foundInTabs = [];

    var sheetsToCheck = [];
    if (targetTab) {
      var specificSheet = ss.getSheetByName(targetTab);
      if (specificSheet) sheetsToCheck.push(specificSheet);
    }

    // Jika tab spesifik tidak ditemukan atau tidak diberikan, cek semua SDR tabs
    if (sheetsToCheck.length === 0) {
      for (var i = 0; i < SDR_TABS.length; i++) {
        var s = ss.getSheetByName(SDR_TABS[i]);
        if (s) sheetsToCheck.push(s);
      }
    }

    // Loop lembar sheet yang dipilih
    for (var j = 0; j < sheetsToCheck.length; j++) {
      var sheet = sheetsToCheck[j];
      var data = sheet.getDataRange().getValues();
      if (!data || data.length <= 1) continue;

      // Iterasi dari bawah ke atas agar penghapusan baris tidak merusak nomor indeks baris lain
      for (var r = data.length - 1; r >= 1; r--) {
        var rowName = String(data[r][0] || '').trim().toLowerCase();
        if (rowName === normalizedTarget) {
          sheet.deleteRow(r + 1); // 1-based index di Google Sheets
          deletedCount++;
          foundInTabs.push(sheet.getName());
        }
      }
    }

    // Jika masih belum ditemukan dan targetTab awal spesifik, coba cek seluruh sheet yang ada
    if (deletedCount === 0 && targetTab) {
      var allSheets = ss.getSheets();
      for (var k = 0; k < allSheets.length; k++) {
        var currentSheet = allSheets[k];
        if (currentSheet.getName() === targetTab) continue;
        var sheetData = currentSheet.getDataRange().getValues();
        for (var rowIdx = sheetData.length - 1; rowIdx >= 1; rowIdx--) {
          var nameCell = String(sheetData[rowIdx][0] || '').trim().toLowerCase();
          if (nameCell === normalizedTarget) {
            currentSheet.deleteRow(rowIdx + 1);
            deletedCount++;
            foundInTabs.push(currentSheet.getName());
          }
        }
      }
    }

    return {
      success: true,
      message: deletedCount > 0 
        ? ("Berhasil menghapus " + deletedCount + " baris bisnis '" + businessName + "' dari tab [" + foundInTabs.join(", ") + "]")
        : ("Bisnis '" + businessName + "' tidak ditemukan di spreadsheet"),
      deletedCount: deletedCount,
      tabs: foundInTabs,
      businessName: businessName
    };
  } catch (err) {
    return { success: false, error: "Gagal menghapus baris di sheet: " + err.toString() };
  }
}

/**
 * Mengambil semua baris bisnis aktif dari 9 tab SDR di Google Spreadsheet
 */
function getAllBusinessesFromSheet() {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var allBusinesses = [];

    for (var i = 0; i < SDR_TABS.length; i++) {
      var tabName = SDR_TABS[i];
      var sheet = ss.getSheetByName(tabName);
      if (!sheet) continue;

      var values = sheet.getDataRange().getValues();
      if (!values || values.length <= 1) continue;

      // Baris 0 adalah Header, data mulai dari baris 1
      for (var r = 1; r < values.length; r++) {
        var row = values[r];
        var name = String(row[0] || '').trim();
        if (!name) continue; // lewati baris kosong

        var cleanPhone = String(row[15] || '').replace(/[^0-9]/g, '');
        if (cleanPhone.startsWith('62')) cleanPhone = cleanPhone.substring(2);
        if (cleanPhone.startsWith('0')) cleanPhone = cleanPhone.substring(1);

        allBusinesses.push({
          id: "biz-" + tabName.toLowerCase() + "-" + r,
          name: name,
          submissionDate: String(row[1] || ''),
          kitType: String(row[2] || 'MC'),
          kitQuantity: Number(row[3]) || 1,
          rate: String(row[4] || '$6.00'),
          hours: Number(row[5]) || 8,
          title: String(row[6] || 'PIC'),
          accountHolder: String(row[7] || name),
          bankName: String(row[8] || ''),
          accountNumber: String(row[9] || ''),
          accountType: String(row[10] || 'Individual'),
          fullAddress: String(row[11] || ''),
          city: String(row[12] || 'Jakarta'),
          postalCode: String(row[13] || ''),
          email: String(row[14] || ''),
          phone: cleanPhone ? ('+62 ' + cleanPhone) : '',
          idNumber: String(row[16] || ''),
          idCardLink: String(row[17] || ''),
          sdr: tabName
        });
      }
    }

    return {
      success: true,
      count: allBusinesses.length,
      businesses: allBusinesses,
      timestamp: new Date().toISOString()
    };
  } catch (err) {
    return { success: false, error: "Gagal mengambil data dari spreadsheet: " + err.toString() };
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

    // Atur izin agar file dapat diakses/dilihat siapa saja yang memiliki link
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
  try {
    var action = (e && e.parameter && e.parameter.action) ? e.parameter.action : "";
    
    if (action === "get_businesses" || action === "sync") {
      return responseJson(getAllBusinessesFromSheet());
    }

    if (action === "delete" || action === "delete_business") {
      var businessName = e.parameter.businessName || e.parameter.name || "";
      var targetTab = e.parameter.targetTab || e.parameter.sdr || "";
      return responseJson(deleteBusinessFromSheet(businessName, targetTab));
    }

    return responseJson({
      status: "ok",
      service: "Atlas Capture CRM Drive & Sheet Webhook",
      folderId: DRIVE_FOLDER_ID,
      folderUrl: "https://drive.google.com/drive/folders/" + DRIVE_FOLDER_ID,
      actionsSupported: ["upload", "save_business", "delete_business", "get_businesses"],
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    return responseJson({ success: false, error: err.toString() }, 500);
  }
}

function responseJson(data, code) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

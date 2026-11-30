/**
 * ATLAS CAPTURE CRM - GOOGLE APPS SCRIPT WEBHOOK
 * 
 * Skrip ini dipasang di Google Apps Script (Extensions -> Apps Script pada Google Spreadsheet)
 * untuk menangani:
 * 1. Upload KTP / SIM / Pasport langsung ke folder Drive ID Card (17CkQxWRu8vKlhYNQUIal7xfjA7F5J82F)
 * 2. Upload Bukti Rekening langsung ke folder Drive Bank Proof (1joeN7KNegME_zUDRS1aLYgiKL88X5BiE)
 * 3. Upload Agreement Dokumen (.docx) langsung ke folder Drive Agreement (1vwC0luMGOj7jmWkZl1VzCs0yccRKDqyo)
 * 4. Menambahkan data bisnis langsung ke tab SDR yang TEPAT (tidak akan pernah membuat sheet baru)
 * 5. MENGHAPUS data bisnis dari Google Spreadsheet jika dihapus di CRM (bidirectional delete)
 * 6. Mengambil seluruh data bisnis aktif dari semua tab SDR (bidirectional sync)
 * 
 * 9 TAB RESMI DI SPREADSHEET:
 * - Ariel Atilla
 * - Aziizu Billy Guntara
 * - Muhammad Riski Hendra Dermawan
 * - Irwan Bakri
 * - Markus Lintang
 * - Riki Ramadhan
 * - Muhammad Reksi Setiawan
 * - Sefti Arani
 * - Wahyu Ari Wibowo
 */

// 3 FOLDER DRIVE SPESIFIK:
const FOLDER_ID_CARDS = "17CkQxWRu8vKlhYNQUIal7xfjA7F5J82F";      // KTP, SIM, Pasport
const FOLDER_BANK_PROOFS = "1joeN7KNegME_zUDRS1aLYgiKL88X5BiE";  // Proof of Bank Account
const FOLDER_AGREEMENTS = "1vwC0luMGOj7jmWkZl1VzCs0yccRKDqyo";   // Agreements

const SDR_TABS = [
  "Ariel Atilla",
  "Aziizu Billy Guntara",
  "Muhammad Riski Hendra Dermawan",
  "Irwan Bakri",
  "Markus Lintang",
  "Riki Ramadhan",
  "Muhammad Reksi Setiawan",
  "Sefti Arani",
  "Wahyu Ari Wibowo"
];

/**
 * JALANKAN FUNGSI INI SEKALI DI EDITOR APPS SCRIPT UNTUK MEMBERIKAN IZIN GOOGLE DRIVE (WRITE & CREATE):
 * 1. Di toolbar atas editor Apps Script, pilih fungsi "authorizePermissions".
 * 2. Klik tombol "Run" (Jalankan).
 * 3. Pop-up "Authorization required" akan muncul -> Klik "Review permissions" -> Pilih akun Google Anda.
 * 4. Klik "Advanced" (Lanjutan) -> Klik "Go to ... (unsafe)" -> Klik "Allow" (Izinkan).
 * Selesai! Script sekarang memiliki izin penuh (https://www.googleapis.com/auth/drive) untuk membuat file di Google Drive.
 */
function authorizePermissions() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  // Wajib memanggil createFile agar Google Apps Script meminta izin tulis/buat file penuh (https://www.googleapis.com/auth/drive)
  var dummy = DriveApp.createFile("atlas_auth_test.txt", "authorization test");
  dummy.setTrashed(true); // langsung buang ke sampah file dummy ini
  Logger.log("Izin Google Drive (Full Write & Create) & Spreadsheet BERHASIL DIAKTIFKAN!");
}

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

    // ACTION 3: UPLOAD SATUAN FILE KE GOOGLE DRIVE
    if (data.action === "upload" || (data.filename && data.base64Data && !data.row)) {
      var targetFolderId = data.folderId;
      if (!targetFolderId) {
        var cat = (data.category || "").toLowerCase();
        var fname = (data.filename || "").toLowerCase();
        if (cat === "idcard" || fname.indexOf("ktp") !== -1 || fname.indexOf("sim") !== -1 || fname.indexOf("passport") !== -1 || fname.indexOf("pasport") !== -1) {
          targetFolderId = FOLDER_ID_CARDS;
        } else if (cat === "bankproof" || fname.indexOf("bank") !== -1 || fname.indexOf("rekening") !== -1) {
          targetFolderId = FOLDER_BANK_PROOFS;
        } else if (cat === "agreement" || fname.indexOf("agreement") !== -1) {
          targetFolderId = FOLDER_AGREEMENTS;
        } else {
          targetFolderId = FOLDER_ID_CARDS;
        }
      }
      var uploadResult = saveFileToFolder(targetFolderId, data);
      return responseJson(uploadResult);
    }

    // ACTION 4: SIMPAN BISNIS & SEMUA FILE (KTP, BUKTI REKENING, AGREEMENT) SEKALIGUS
    if (data.action === "save_business" || (data.business && (data.targetTab || data.sdr))) {
      var idCardDriveUrl = "";
      var bankProofDriveUrl = "";
      var agreementDriveUrl = "";
      var bizName = (data.business && data.business.name) ? data.business.name : (data.businessName || "Business");

      // 1. Upload KTP / SIM / Pasport ke FOLDER_ID_CARDS: CUKUP NAMA BISNIS ([Nama Bisnis].[ext]) & 1 FILE
      if (data.idDocBase64) {
        var idRes = saveFileToFolder(FOLDER_ID_CARDS, {
          filename: data.idDocName || "KTP.jpg",
          base64Data: data.idDocBase64,
          mimeType: data.idDocMimeType || "image/jpeg"
        }, bizName, ".jpg");
        if (idRes.success) idCardDriveUrl = idRes.fileUrl;
      }

      // 2. Upload Bukti Rekening ke FOLDER_BANK_PROOFS: CUKUP NAMA BISNIS ([Nama Bisnis].[ext]) & 1 FILE
      if (data.bankProofBase64) {
        var bankRes = saveFileToFolder(FOLDER_BANK_PROOFS, {
          filename: data.bankProofName || "BankProof.jpg",
          base64Data: data.bankProofBase64,
          mimeType: data.bankProofMimeType || "image/jpeg"
        }, bizName, ".jpg");
        if (bankRes.success) bankProofDriveUrl = bankRes.fileUrl;
      }

      // 3. Upload Agreement ke FOLDER_AGREEMENTS: CUKUP NAMA BISNIS ([Nama Bisnis].docx) & 1 FILE
      if (data.agreementBase64) {
        var agrRes = saveFileToFolder(FOLDER_AGREEMENTS, {
          filename: bizName + ".docx",
          base64Data: data.agreementBase64,
          mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        }, bizName, ".docx");
        if (agrRes.success) agreementDriveUrl = agrRes.fileUrl;
      }

      // Perbarui kolom link di row jika ada URL file baru
      var row = data.row || [];
      if (idCardDriveUrl && row.length >= 18) {
        row[17] = idCardDriveUrl; // Kolom ke-18: ID Card Link
      }

      // Simpan atau update ke sheet SDR yang tepat (HANYA 1 ROW PER BISNIS)
      var targetTab = data.targetTab || data.sdr || "Ariel Atilla";
      var saveResult = saveOrUpdateRowInSheet(targetTab, row);

      return responseJson({
        success: true,
        message: "Business and files saved successfully into tab [" + saveResult.tab + "]",
        idCardDriveUrl: idCardDriveUrl,
        bankProofDriveUrl: bankProofDriveUrl,
        agreementDriveUrl: agreementDriveUrl,
        saveResult: saveResult
      });
    }

    // ACTION 5: APPEND / UPDATE ROW BIASA
    if (data.row && (data.targetTab || data.sdr)) {
      var res = saveOrUpdateRowInSheet(data.targetTab || data.sdr, data.row);
      return responseJson(res);
    }

    return responseJson({ success: true, message: "Webhook ping received" });

  } catch (err) {
    return responseJson({ success: false, error: err.toString() }, 500);
  }
}

/**
 * Mendapatkan ekstensi file yang bersih (misal: .jpg, .png, .pdf, .docx)
 */
function getCleanExtension(filename, defaultExt) {
  if (!filename) return defaultExt || ".jpg";
  var clean = String(filename).trim();
  if (clean.indexOf(" ") !== -1) {
    clean = clean.split(" ")[0];
  }
  var idx = clean.lastIndexOf(".");
  if (idx !== -1 && idx < clean.length - 1) {
    var ext = clean.substring(idx).toLowerCase();
    if (ext === ".jpg" || ext === ".jpeg" || ext === ".png" || ext === ".webp" || ext === ".pdf" || ext === ".docx") {
      return ext;
    }
  }
  return defaultExt || ".jpg";
}

/**
 * Menyimpan file Base64 ke folder Google Drive spesifik:
 * - Format nama file: CUKUP NAMA BISNIS ([Nama Bisnis].[ext])
 * - Per bisnis HANYA 1 FILE: menghapus file lama jika sudah ada
 */
function saveFileToFolder(folderId, fileData, bizName, defaultExt) {
  try {
    if (!folderId) {
      return { success: false, error: "Target folder ID is missing" };
    }
    var folder = DriveApp.getFolderById(folderId);
    var base64String = (fileData.base64Data || "").replace(/^data:[^;]+;base64,/, "");
    if (!base64String) {
      return { success: false, error: "base64Data is empty" };
    }
    var decoded = Utilities.base64Decode(base64String);

    var cleanBizName = String(bizName || fileData.businessName || fileData.prefix || "Business").trim();
    var ext = getCleanExtension(fileData.filename, defaultExt || ".jpg");
    var finalFilename = cleanBizName + ext;
    var mimeType = fileData.mimeType || "application/octet-stream";

    // 1. Hapus file lama untuk bisnis ini di folder agar HANYA ADA 1 FILE PER BISNIS
    try {
      var existingFiles = folder.getFiles();
      var targetLower = cleanBizName.toLowerCase();
      while (existingFiles.hasNext()) {
        var exFile = existingFiles.next();
        var exName = exFile.getName().toLowerCase();
        if (exName === finalFilename.toLowerCase() || 
            exName.indexOf(targetLower + ".") === 0 || 
            exName.indexOf(targetLower + "_") === 0 ||
            exName === targetLower) {
          exFile.setTrashed(true);
        }
      }
    } catch (cleanErr) {}

    // 2. Buat 1 file baru dengan nama: [Nama Bisnis].[ext]
    var blob = Utilities.newBlob(decoded, mimeType, finalFilename);
    var file = folder.createFile(blob);

    // Atur izin agar file dapat diakses siapa saja yang memiliki link (jika diizinkan organisasi)
    try {
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    } catch (shareErr) {}

    return {
      success: true,
      fileId: file.getId(),
      filename: file.getName(),
      fileUrl: file.getUrl(),
      downloadUrl: "https://drive.google.com/uc?id=" + file.getId() + "&export=download",
      folderUrl: "https://drive.google.com/drive/folders/" + folderId
    };
  } catch (e) {
    return {
      success: false,
      error: "Gagal menyimpan file ke Drive folder [" + folderId + "]: " + e.toString()
    };
  }
}

/**
 * Mencari sheet SDR yang benar tanpa pernah membuat sheet baru
 */
function findSheetForSdr(ss, targetTab) {
  if (!targetTab) return ss.getSheetByName("Ariel Atilla") || ss.getSheets()[0];

  // 1. Coba pencarian nama persis
  var exactSheet = ss.getSheetByName(targetTab);
  if (exactSheet && targetTab !== "Sefti") return exactSheet;

  var lower = String(targetTab).trim().toLowerCase();
  var allSheets = ss.getSheets();

  // 2. Pemetaan kata kunci ke 9 tab resmi
  var officialName = "";
  if (lower.indexOf("sefti") !== -1) officialName = "Sefti Arani";
  else if (lower.indexOf("billy") !== -1 || lower.indexOf("aziizu") !== -1) officialName = "Aziizu Billy Guntara";
  else if (lower.indexOf("hendra") !== -1 || lower.indexOf("dermawan") !== -1) officialName = "Muhammad Riski Hendra Dermawan";
  else if (lower.indexOf("irwan") !== -1) officialName = "Irwan Bakri";
  else if (lower.indexOf("markus") !== -1 || lower.indexOf("lintang") !== -1) officialName = "Markus Lintang";
  else if (lower.indexOf("reksi") !== -1) officialName = "Muhammad Reksi Setiawan";
  else if (lower.indexOf("riki") !== -1 || lower.indexOf("ramadhan") !== -1) officialName = "Riki Ramadhan";
  else if (lower.indexOf("wahyu") !== -1) officialName = "Wahyu Ari Wibowo";
  else if (lower.indexOf("ariel") !== -1) officialName = "Ariel Atilla";

  if (officialName) {
    var mappedSheet = ss.getSheetByName(officialName);
    if (mappedSheet) return mappedSheet;
  }

  // 3. Cari sheet yang namanya mengandung substring
  for (var i = 0; i < allSheets.length; i++) {
    var curName = allSheets[i].getName().toLowerCase();
    if (curName === "sefti") continue; // hindari sheet duplikat yang tidak sengaja terbuat
    if (curName.indexOf(lower) !== -1 || lower.indexOf(curName) !== -1) {
      return allSheets[i];
    }
  }

  // Fallback ke sheet pertama, TIDAK PERNAH membuat sheet baru
  return ss.getSheets()[0];
}

/**
 * Otomatis membersihkan sheet duplikat 'Sefti' jika pernah tidak sengaja terbuat
 */
function cleanUpAccidentalSheets(ss) {
  try {
    var accidentalSheet = ss.getSheetByName("Sefti");
    var realSheet = ss.getSheetByName("Sefti Arani");
    if (accidentalSheet && realSheet) {
      var data = accidentalSheet.getDataRange().getValues();
      if (data && data.length > 1) {
        for (var r = 1; r < data.length; r++) {
          if (data[r][0] && String(data[r][0]).trim()) {
            realSheet.appendRow(data[r]);
          }
        }
      }
      ss.deleteSheet(accidentalSheet);
    }
  } catch (e) {
    // Abaikan jika sheet sedang dikunci
  }
}

/**
 * Menyimpan atau memperbarui data bisnis di sheet SDR:
 * Menjamin HANYA 1 BARIS PER BISNIS (jika sudah ada, UPDATE barisnya dan hapus baris duplikat)
 */
function saveOrUpdateRowInSheet(tabName, rowData) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    cleanUpAccidentalSheets(ss);

    var sheet = findSheetForSdr(ss, tabName);
    var bizName = String(rowData[0] || '').trim().toLowerCase();

    if (!bizName) {
      sheet.appendRow(rowData);
      return { success: true, tab: sheet.getName(), action: "appended" };
    }

    var data = sheet.getDataRange().getValues();
    var foundRowIndex = -1;
    var duplicateRowIndices = [];

    // Cari apakah bisnis sudah ada di sheet (abaikan header baris index 0)
    for (var r = 1; r < data.length; r++) {
      var currentName = String(data[r][0] || '').trim().toLowerCase();
      if (currentName === bizName) {
        if (foundRowIndex === -1) {
          foundRowIndex = r + 1; // 1-based index di Google Sheets
        } else {
          duplicateRowIndices.push(r + 1);
        }
      }
    }

    // Jika ada baris duplikat sebelumnya, hapus dari bawah ke atas agar HANYA 1 BARIS
    for (var d = duplicateRowIndices.length - 1; d >= 0; d--) {
      sheet.deleteRow(duplicateRowIndices[d]);
    }

    if (foundRowIndex !== -1) {
      // Update baris yang sudah ada (TIDAK MENAMBAH BARIS BARU)
      sheet.getRange(foundRowIndex, 1, 1, rowData.length).setValues([rowData]);
      return {
        success: true,
        tab: sheet.getName(),
        action: "updated",
        rowNumber: foundRowIndex,
        message: "Baris bisnis '" + rowData[0] + "' berhasil diperbarui (tetap 1 baris)"
      };
    } else {
      // Bisnis baru: tambahkan 1 baris
      sheet.appendRow(rowData);
      return {
        success: true,
        tab: sheet.getName(),
        action: "appended",
        rowNumber: sheet.getLastRow(),
        message: "1 baris baru untuk bisnis '" + rowData[0] + "' berhasil ditambahkan"
      };
    }
  } catch (e) {
    return { success: false, error: "Gagal menyimpan ke sheet: " + e.toString() };
  }
}

function appendRowToSheet(tabName, rowData) {
  return saveOrUpdateRowInSheet(tabName, rowData);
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
      var specificSheet = findSheetForSdr(ss, targetTab);
      if (specificSheet) sheetsToCheck.push(specificSheet);
    }

    // Jika tab spesifik tidak ditemukan atau tidak diberikan, cek seluruh 9 SDR tabs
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
          id: "biz-" + tabName.toLowerCase().replace(/[^a-z0-9]/g, '-') + "-" + r,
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
      folders: {
        idCards: FOLDER_ID_CARDS,
        bankProofs: FOLDER_BANK_PROOFS,
        agreements: FOLDER_AGREEMENTS
      },
      tabs: SDR_TABS,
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

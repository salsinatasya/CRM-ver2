import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const SPREADSHEET_ID = '1pe0ONg-t_Kqe6jnSkGFc1ztrq6dbQXHa3k_Mec2_-2I';
export const USERS_SPREADSHEET_ID = '1YRSrVZFm3gxTU7ZzCjPWYbMzgHo0EufvMQ9ZQ0XRPM4';
export const USERS_SPREADSHEET_URL = 'https://docs.google.com/spreadsheets/d/1YRSrVZFm3gxTU7ZzCjPWYbMzgHo0EufvMQ9ZQ0XRPM4/edit?usp=sharing';
export const GOOGLE_DRIVE_FOLDER_URL = 'https://drive.google.com/drive/folders/1-7OgiIGspNru-Vf7QyhnFtG6lOovh7JM?usp=sharing';

export const SDR_TABS = [
  'Ariel',
  'Billy',
  'Hendra',
  'Irwan',
  'Markus',
  'RIki',
  'Reksi',
  'Sefti',
  'Wahyu'
];

/**
 * Resolves the Google Spreadsheet tab name from SDR name accurately
 */
export function getTabNameForSdr(sdrName) {
  if (!sdrName) return 'Ariel';
  const lower = String(sdrName).trim().toLowerCase();

  // Keyword-based precise mapping to the 9 tabs
  if (lower.includes('billy') || lower.includes('aziizu')) return 'Billy';
  if (lower.includes('hendra')) return 'Hendra';
  if (lower.includes('irwan')) return 'Irwan';
  if (lower.includes('markus') || lower.includes('lintang')) return 'Markus';
  if (lower.includes('reksi')) return 'Reksi';
  if (lower.includes('riki') || lower.includes('ramadhan')) return 'RIki';
  if (lower.includes('sefti')) return 'Sefti';
  if (lower.includes('wahyu')) return 'Wahyu';
  if (lower.includes('ariel')) return 'Ariel';

  return 'Ariel';
}

/**
 * Format business into the 18 columns of the Google Spreadsheet:
 * 1. Business Name
 * 2. Submission Date
 * 3. Hardware
 * 4. Quantity
 * 5. Rate ($/hr)
 * 6. Hours
 * 7. Title
 * 8. Account Name
 * 9. Bank
 * 10. Account Number
 * 11. Recipient Type
 * 12. Street Address
 * 13. City
 * 14. Post Code
 * 15. Email
 * 16. Phone
 * 17. ID Card Number
 * 18. ID Card Link
 */
export function businessToSheetRow(b) {
  // Format phone to match sheet (strip +62, spaces, leading 0)
  let cleanPhone = b.phone || '';
  cleanPhone = cleanPhone.replace('+62', '').replace(/[\s-]/g, '').trim();
  if (cleanPhone.startsWith('0')) cleanPhone = cleanPhone.substring(1);

  const qty = b.kitQuantity !== undefined && b.kitQuantity !== null && b.kitQuantity !== ''
    ? String(b.kitQuantity)
    : '1';

  return [
    b.name || '',
    b.submissionDate || new Date().toLocaleDateString('en-GB'),
    b.kitType || 'MC',
    qty,
    b.rate || '$6.00',
    b.hours ? String(b.hours) : '8',
    b.title || 'PIC',
    b.accountHolder || b.name || '',
    b.bankName || '',
    b.accountNumber || '',
    b.accountType || 'Individual',
    b.fullAddress || '',
    b.city || '',
    b.postalCode || '',
    b.email || '',
    cleanPhone,
    b.idNumber || '',
    b.idCardLink || GOOGLE_DRIVE_FOLDER_URL,
  ];
}

/**
 * Append row to Google Spreadsheet in the backend
 */
export async function appendToGoogleSheet(business) {
  const row = businessToSheetRow(business);
  const targetTab = getTabNameForSdr(business.sdr);

  // Check config or environment variable for Webhook URL
  let webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL || '';
  try {
    const configPath = path.join(__dirname, 'config.json');
    if (fs.existsSync(configPath)) {
      const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      if (config.webhookUrl) webhookUrl = config.webhookUrl;
    }
  } catch (err) {
    console.warn('Could not read config.json:', err);
  }

  // Log the append event in server/data/sync_log.json
  const syncLogPath = path.join(__dirname, 'data', 'sync_log.json');
  const logEntry = {
    timestamp: new Date().toISOString(),
    businessName: business.name,
    sdr: business.sdr,
    targetTab,
    row,
    syncedToGoogle: false,
    message: '',
  };

  if (webhookUrl) {
    try {
      // Check if local uploaded files exist to forward to Google Drive
      let idDocBase64 = '';
      let idDocName = business.idCardFileName || '';
      if (business.idCardFileName) {
        const localPath = path.join(__dirname, 'uploads', business.idCardFileName);
        if (fs.existsSync(localPath)) {
          idDocBase64 = fs.readFileSync(localPath, 'base64');
        }
      }

      let bankProofBase64 = '';
      let bankProofName = business.bankProofFileName || '';
      if (business.bankProofFileName) {
        const localPath = path.join(__dirname, 'uploads', business.bankProofFileName);
        if (fs.existsSync(localPath)) {
          bankProofBase64 = fs.readFileSync(localPath, 'base64');
        }
      }

      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'save_business',
          sdr: targetTab,
          targetTab: targetTab,
          sdrFullName: business.sdr,
          row: row,
          business: business,
          idDocName,
          idDocBase64,
          bankProofName,
          bankProofBase64,
        }),
      });
      logEntry.syncedToGoogle = true;
      logEntry.message = `Successfully appended to Google Sheet tab [${targetTab}] and synced files to Google Drive.`;
      console.log(`[Backend Sheet Sync] Appended "${business.name}" to tab [${targetTab}] and synced files to Drive.`);
    } catch (err) {
      logEntry.message = `Webhook call failed: ${err.message}`;
      console.error(`[Backend Sheet Sync Error]`, err);
    }
  } else {
    logEntry.message = `Saved to backend database. Target tab: [${targetTab}].`;
    console.log(`[Backend Sheet Sync] "${business.name}" saved to database. Target tab: [${targetTab}].`);
  }

  try {
    let logs = [];
    if (fs.existsSync(syncLogPath)) {
      logs = JSON.parse(fs.readFileSync(syncLogPath, 'utf8'));
    }
    logs.unshift(logEntry);
    if (logs.length > 500) logs = logs.slice(0, 500);
    fs.writeFileSync(syncLogPath, JSON.stringify(logs, null, 2), 'utf8');
  } catch (err) {
    console.warn('Could not update sync_log.json:', err);
  }

  return logEntry;
}

/**
 * Robust CSV Parser that handles multiline cells, quotes, and commas
 */
export function parseCsv(text) {
  if (!text) return [];
  const rows = [];
  let currentRow = [];
  let currentVal = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        currentVal += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      currentRow.push(currentVal);
      currentVal = '';
    } else if ((char === '\r' || char === '\n') && !inQuotes) {
      if (char === '\r' && nextChar === '\n') i++;
      currentRow.push(currentVal);
      if (currentRow.some((c) => c.trim())) rows.push(currentRow);
      currentRow = [];
      currentVal = '';
    } else {
      currentVal += char;
    }
  }
  if (currentVal || currentRow.length > 0) {
    currentRow.push(currentVal);
    if (currentRow.some((c) => c.trim())) rows.push(currentRow);
  }
  return rows;
}

/**
 * Fetch current rows for an SDR tab from the public Google Spreadsheet via curl / fetch
 */
export async function fetchTabCsvFromGoogle(tabName) {
  const url = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;
  try {
    const { execSync } = await import('child_process');
    const out = execSync(`curl -sL "${url}"`, { encoding: 'utf8', timeout: 15000 });
    if (out && out.length > 0) return out;
  } catch (err) {
    console.warn(`curl fetchTabCsvFromGoogle failed for tab ${tabName}, trying fetch:`, err.message);
  }

  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP error ${res.status}`);
  return await res.text();
}

/**
 * Fetch all businesses currently active in the 9 SDR tabs of Google Spreadsheet
 */
export async function fetchLiveBusinessesFromGoogleSheets() {
  const allBusinesses = [];

  for (const tabName of SDR_TABS) {
    try {
      const csv = await fetchTabCsvFromGoogle(tabName);
      const rows = parseCsv(csv);
      if (!rows || rows.length <= 1) continue;

      // rows[0] is header, rows[1..] are businesses
      for (let r = 1; r < rows.length; r++) {
        const row = rows[r];
        const name = (row[0] || '').trim();
        if (!name) continue;

        let cleanPhone = (row[15] || '').replace(/[^0-9]/g, '');
        if (cleanPhone.startsWith('62')) cleanPhone = cleanPhone.substring(2);
        if (cleanPhone.startsWith('0')) cleanPhone = cleanPhone.substring(1);

        const kitQty = Number(row[3]) || 1;
        const targetHours = Number(row[5]) || 8;

        allBusinesses.push({
          id: `biz-${tabName.toLowerCase()}-${r}`,
          name: name,
          submissionDate: row[1] || '',
          kitType: row[2] || 'MC',
          kitQuantity: kitQty,
          rate: row[4] || '$6.00',
          hours: targetHours,
          title: row[6] || 'PIC',
          accountHolder: row[7] || name,
          bankName: row[8] || '',
          accountNumber: row[9] || '',
          accountType: row[10] || 'Individual',
          fullAddress: row[11] || '',
          city: row[12] || 'Jakarta',
          postalCode: row[13] || '',
          email: row[14] || '',
          phone: cleanPhone ? `+62 ${cleanPhone}` : '',
          idNumber: row[16] || '',
          idCardLink: row[17] || GOOGLE_DRIVE_FOLDER_URL,
          sdr: tabName,
          status: (targetHours > 0 || (row[2] && row[2].trim())) ? 'running' : 'stopped',
        });
      }
    } catch (err) {
      console.error(`Error fetching live businesses for tab [${tabName}]:`, err.message);
    }
  }

  return allBusinesses;
}

/**
 * Sync local businesses database with Google Sheets:
 * - If a row was deleted in Google Sheets, it is removed from CRM!
 * - If a row was added in Google Sheets, it is added to CRM!
 * - Local metadata (agreement draft, custom files) is preserved.
 */
export async function syncBusinessesWithGoogleSheets() {
  const liveBusinesses = await fetchLiveBusinessesFromGoogleSheets();
  if (!liveBusinesses || liveBusinesses.length === 0) {
    throw new Error('No businesses returned from Google Sheets or fetch failed');
  }

  const businessesFile = path.join(__dirname, 'data', 'businesses.json');
  let localBusinesses = [];
  if (fs.existsSync(businessesFile)) {
    try {
      localBusinesses = JSON.parse(fs.readFileSync(businessesFile, 'utf8'));
    } catch (e) {
      localBusinesses = [];
    }
  }

  // Map local businesses by normalized name for quick lookup and preserving local state
  const localMap = new Map();
  for (const b of localBusinesses) {
    if (b && b.name) {
      localMap.set(b.name.trim().toLowerCase(), b);
    }
  }

  const liveNames = new Set(liveBusinesses.map((b) => b.name.trim().toLowerCase()));

  // Count additions and deletions
  let addedCount = 0;
  let removedCount = 0;

  for (const [normName] of localMap.entries()) {
    if (!liveNames.has(normName)) {
      removedCount++;
    }
  }

  // Build synced list based strictly on live Google Sheets
  const syncedBusinesses = liveBusinesses.map((liveBiz) => {
    const normName = liveBiz.name.trim().toLowerCase();
    const existing = localMap.get(normName);
    if (!existing) {
      addedCount++;
      return liveBiz;
    }

    // Merge: live spreadsheet data takes precedence for sheet columns,
    // local fields (like agreement files, custom upload URLs) are preserved
    return {
      ...liveBiz,
      id: existing.id || liveBiz.id,
      agreementFile: existing.agreementFile,
      agreementTitle: existing.agreementTitle,
      agreementDate: existing.agreementDate,
      agreementTerm: existing.agreementTerm,
      agreementSavedToDrive: existing.agreementSavedToDrive,
      agreementDriveUrl: existing.agreementDriveUrl,
      idCardFileName: existing.idCardFileName,
      idCardPreviewUrl: existing.idCardPreviewUrl,
      bankProofFileName: existing.bankProofFileName,
      bankProofPreviewUrl: existing.bankProofPreviewUrl,
      bankProofLink: existing.bankProofLink,
      status: existing.status || liveBiz.status,
    };
  });

  // Save to businesses.json
  fs.writeFileSync(businessesFile, JSON.stringify(syncedBusinesses, null, 2), 'utf8');

  console.log(
    `[Google Sheets Sync Complete] Total: ${syncedBusinesses.length} businesses. Added: ${addedCount}, Removed (deleted in sheets): ${removedCount}.`
  );

  return {
    businesses: syncedBusinesses,
    total: syncedBusinesses.length,
    addedCount,
    removedCount,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Delete business from Google Sheets via Webhook
 */
export async function deleteBusinessFromGoogleSheet(businessName, sdrName) {
  let webhookUrl = '';
  try {
    const configPath = path.join(__dirname, 'config.json');
    if (fs.existsSync(configPath)) {
      const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      if (config.webhookUrl) webhookUrl = config.webhookUrl;
    }
  } catch (err) {}

  const targetTab = getTabNameForSdr(sdrName);

  if (!webhookUrl) {
    return { success: true, message: 'No webhook configured; deleted locally.' };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'delete_business',
        businessName: businessName,
        targetTab: targetTab,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      return data;
    }
    return { success: false, error: `Webhook returned HTTP ${res.status}` };
  } catch (err) {
    console.warn(`[Delete Webhook Warning] Webhook call failed: ${err.message}`);
    return { success: false, error: err.message };
  }
}


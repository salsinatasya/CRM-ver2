import { Business, SDR } from '../types';
import {
  SPREADSHEET_ID,
  SPREADSHEET_URL,
  USERS_SPREADSHEET_ID,
  USERS_SPREADSHEET_URL,
  SPREADSHEET_BUSINESSES,
  SDR_TAB_MAPPING,
  GOOGLE_DRIVE_FOLDER_URL,
} from '../data/sheetsData';

const STORAGE_KEY = 'atlas_crm_businesses_v3';
const WEBHOOK_KEY = 'atlas_crm_sheets_webhook_url';

export {
  SPREADSHEET_ID,
  SPREADSHEET_URL,
  USERS_SPREADSHEET_ID,
  USERS_SPREADSHEET_URL,
  SDR_TAB_MAPPING,
  GOOGLE_DRIVE_FOLDER_URL,
};

/**
 * Loads businesses from localStorage, falling back to the 431 pre-extracted businesses from the spreadsheet.
 */
export function loadStoredBusinesses(): Business[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Failed to load businesses from localStorage:', e);
  }
  return SPREADSHEET_BUSINESSES;
}

/**
 * Persists the current businesses list to localStorage.
 */
export function persistBusinesses(businesses: Business[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(businesses));
  } catch (e) {
    console.warn('Failed to persist businesses to localStorage:', e);
  }
}

/**
 * Reset local businesses back to the spreadsheet baseline.
 */
export function resetToSpreadsheetBaseline(): Business[] {
  localStorage.removeItem(STORAGE_KEY);
  return SPREADSHEET_BUSINESSES;
}

/**
 * Dynamically computes SDR statistics (totalBusinesses and runningBusinesses)
 * based on the active businesses list.
 */
export function computeSdrStats(sdrs: SDR[], businesses: Business[]): SDR[] {
  return sdrs.map((sdr) => {
    const sdrNameLower = sdr.name.toLowerCase();
    
    // Find matching businesses for this SDR
    const matchedBusinesses = businesses.filter((b) => {
      const bSdrLower = (b.sdr || '').toLowerCase();
      if (!bSdrLower) return false;
      return (
        bSdrLower === sdrNameLower ||
        sdrNameLower.includes(bSdrLower) ||
        bSdrLower.includes(sdrNameLower) ||
        // Check for first name match (e.g. 'Ariel', 'Billy', 'Hendra', 'Irwan', 'Markus', 'Riki', 'Reksi', 'Sefti', 'Wahyu')
        sdrNameLower.split(' ')[0] === bSdrLower.split(' ')[0]
      );
    });

    // Running businesses: businesses with target hours > 0 or with hardware allocated
    const running = matchedBusinesses.filter((b) => {
      return (b.hours && b.hours > 0) || (b.kitType && b.kitType.length > 0);
    });

    return {
      ...sdr,
      totalBusinesses: matchedBusinesses.length,
      runningBusinesses: running.length,
    };
  });
}

/**
 * Resolves the Google Spreadsheet tab name from SDR name accurately
 * matching the 9 exact sheet tabs in the spreadsheet
 */
export function getTabNameForSdr(sdrName: string | undefined): string {
  if (!sdrName) return 'Ariel Atilla';
  const lower = String(sdrName).trim().toLowerCase();

  if (lower.includes('sefti')) return 'Sefti Arani';
  if (lower.includes('billy') || lower.includes('aziizu')) return 'Aziizu Billy Guntara';
  if (lower.includes('hendra') || (lower.includes('riski') && lower.includes('dermawan'))) return 'Muhammad Riski Hendra Dermawan';
  if (lower.includes('irwan')) return 'Irwan Bakri';
  if (lower.includes('markus') || lower.includes('lintang')) return 'Markus Lintang';
  if (lower.includes('reksi')) return 'Muhammad Reksi Setiawan';
  if (lower.includes('riki') || lower.includes('ramadhan')) return 'Riki Ramadhan';
  if (lower.includes('wahyu')) return 'Wahyu Ari Wibowo';
  if (lower.includes('ariel')) return 'Ariel Atilla';

  return 'Ariel Atilla';
}

/**
 * Format a business into a Google Spreadsheet compatible row
 * matching the 18 columns of the sheet:
 * [Business Name, Submission Date, Hardware, Quantity, Rate ($/hr), Hours, Title, Account Name, Bank, Account Number, Recipient Type, Street Address, City, Post Code, Email, Phone, ID Card Number, ID Card Link]
 */
export function businessToSheetRow(b: Business): string[] {
  let cleanPhone = b.phone || '';
  cleanPhone = cleanPhone.replace('+62', '').replace(/[\s-]/g, '').trim();
  if (cleanPhone.startsWith('0')) cleanPhone = cleanPhone.substring(1);

  const qty = (b.kitQuantity !== undefined && b.kitQuantity !== null)
    ? String(b.kitQuantity)
    : '1';

  return [
    b.name || '',
    b.submissionDate || new Date().toLocaleDateString('en-GB'),
    b.kitType || 'MC',
    qty,
    b.rate || '$6.00',
    b.hours ? String(b.hours) : '8',
    'PIC',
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
 * Optional Google Apps Script Webhook integration:
 * If user configures a webhook URL for the Google Sheet, this will post the new row directly.
 */
export function getWebhookUrl(): string {
  return localStorage.getItem(WEBHOOK_KEY) || '';
}

export function setWebhookUrl(url: string): void {
  localStorage.setItem(WEBHOOK_KEY, url);
}

export async function appendBusinessToGoogleSheet(business: Business): Promise<{ success: boolean; message: string }> {
  // Try getting webhook from server config first, fallback to localStorage
  let webhookUrl = getWebhookUrl();
  try {
    const cfgRes = await fetch('/api/config');
    if (cfgRes.ok) {
      const cfg = await cfgRes.json();
      if (cfg.webhookUrl) webhookUrl = cfg.webhookUrl;
    }
  } catch (e) {
    // fallback to local
  }

  if (!webhookUrl) {
    return {
      success: true,
      message: 'Business saved locally in CRM database.',
    };
  }

  const targetTab = getTabNameForSdr(business.sdr);
  const row = businessToSheetRow(business);

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({
        action: 'save_business',
        sdr: targetTab,
        targetTab: targetTab,
        sdrFullName: business.sdr,
        row: row,
        business: business,
        idDocName: business.idCardFileName || `${(business.name || 'Merchant').replace(/[^a-zA-Z0-9]/g, '_')}_ID.jpg`,
        idDocBase64: business.idCardBase64,
        bankProofName: business.bankProofFileName || `${(business.name || 'Merchant').replace(/[^a-zA-Z0-9]/g, '_')}_BankProof.jpg`,
        bankProofBase64: business.bankProofBase64,
        agreementName: business.agreementFile || `${(business.name || 'Merchant').replace(/[^a-zA-Z0-9]/g, '_')}_Agreement.docx`,
        agreementBase64: business.agreementBase64,
        agreements: business.agreements,
      }),
      mode: 'no-cors',
    });

    return {
      success: true,
      message: `Appended row for ${business.name} to Google Sheet tab [${targetTab}] and synced files to Google Drive!`,
    };
  } catch (error) {
    console.error('Failed to post to Google Sheets webhook:', error);
    return {
      success: false,
      message: `Could not send to Google Sheets webhook: ${String(error)}`,
    };
  }
}

/**
 * Direct browser file upload to Google Drive via Apps Script webhook
 */
export async function uploadFileDirectlyToDrive(
  filename: string,
  base64Data: string,
  mimeType: string,
  category: 'idCard' | 'bankProof' | 'agreement' = 'idCard',
  prefix?: string
): Promise<{ success: boolean }> {
  let webhookUrl = getWebhookUrl();
  try {
    const cfgRes = await fetch('/api/config');
    if (cfgRes.ok) {
      const cfg = await cfgRes.json();
      if (cfg.webhookUrl) webhookUrl = cfg.webhookUrl;
    }
  } catch (e) {}

  if (!webhookUrl) return { success: false };

  let folderId = '17CkQxWRu8vKlhYNQUIal7xfjA7F5J82F'; // Default: KTP, SIM, Pasport
  if (category === 'bankProof') folderId = '1joeN7KNegME_zUDRS1aLYgiKL88X5BiE';
  if (category === 'agreement') folderId = '1vwC0luMGOj7jmWkZl1VzCs0yccRKDqyo';

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({
        action: 'upload',
        folderId: folderId,
        category: category,
        filename,
        base64Data: base64Data.replace(/^data:[^;]+;base64,/, ''),
        mimeType: mimeType || 'image/jpeg',
        prefix: prefix || '',
      }),
      mode: 'no-cors',
    });
    return { success: true };
  } catch (err) {
    console.warn('Direct Drive upload error:', err);
    return { success: false };
  }
}

/**
 * Delete business from both CRM backend and Google Spreadsheet via Webhook
 */
export async function deleteBusinessFromGoogleSheet(business: Business): Promise<{ success: boolean; message: string }> {
  let webhookUrl = getWebhookUrl();
  try {
    const cfgRes = await fetch('/api/config');
    if (cfgRes.ok) {
      const cfg = await cfgRes.json();
      if (cfg.webhookUrl) webhookUrl = cfg.webhookUrl;
    }
  } catch (e) {}

  const targetTab = getTabNameForSdr(business.sdr);

  // 1. Tell backend to delete
  try {
    await fetch(`/api/businesses/${business.id}`, {
      method: 'DELETE',
    });
  } catch (e) {
    console.warn('Backend DELETE error:', e);
  }

  // 2. Direct browser webhook call to delete row in Google Sheet
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify({
          action: 'delete_business',
          businessName: business.name,
          targetTab: targetTab,
        }),
        mode: 'no-cors',
      });
      return {
        success: true,
        message: `Bisnis “${business.name}” berhasil dihapus dari CRM dan Google Spreadsheet!`,
      };
    } catch (err) {
      console.warn('Webhook delete error:', err);
    }
  }

  return {
    success: true,
    message: `Bisnis “${business.name}” berhasil dihapus dari CRM.`,
  };
}

/**
 * Robust CSV Parser for client-side parsing
 */
export function parseCsv(text: string): string[][] {
  if (!text) return [];
  const rows: string[][] = [];
  let currentRow: string[] = [];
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

const SDR_TABS_LIST = [
  'Ariel Atilla',
  'Aziizu Billy Guntara',
  'Muhammad Riski Hendra Dermawan',
  'Irwan Bakri',
  'Markus Lintang',
  'Riki Ramadhan',
  'Muhammad Reksi Setiawan',
  'Sefti Arani',
  'Wahyu Ari Wibowo'
];

/**
 * Two-way sync: fetches live businesses from Google Sheets.
 * If a row was deleted in Google Sheets, it is removed from CRM!
 * If a row was added in Google Sheets, it is added to CRM!
 */
export async function syncWithGoogleSheets(currentLocalList: Business[] = []): Promise<{
  success: boolean;
  businesses: Business[];
  addedCount: number;
  removedCount: number;
  message: string;
}> {
  // Try server sync first
  try {
    const res = await fetch('/api/sheets/sync', { method: 'POST' });
    if (res.ok) {
      const data = await res.json();
      if (data.success && Array.isArray(data.businesses)) {
        persistBusinesses(data.businesses);
        return {
          success: true,
          businesses: data.businesses,
          addedCount: data.addedCount || 0,
          removedCount: data.removedCount || 0,
          message: data.message || `Sync selesai: ${data.businesses.length} bisnis aktif.`,
        };
      }
    }
  } catch (err) {
    console.warn('Backend sync failed, falling back to direct browser Google Sheets sync:', err);
  }

  // Fallback: direct browser fetch from Google Sheets gviz CSV
  try {
    const liveBusinesses: Business[] = [];

    await Promise.all(
      SDR_TABS_LIST.map(async (tabName) => {
        try {
          const url = `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(tabName)}`;
          const res = await fetch(url);
          if (!res.ok) return;
          const text = await res.text();
          const rows = parseCsv(text);
          if (!rows || rows.length <= 1) return;

          for (let r = 1; r < rows.length; r++) {
            const row = rows[r];
            const name = (row[0] || '').trim();
            if (!name) continue;

            let cleanPhone = (row[15] || '').replace(/[^0-9]/g, '');
            if (cleanPhone.startsWith('62')) cleanPhone = cleanPhone.substring(2);
            if (cleanPhone.startsWith('0')) cleanPhone = cleanPhone.substring(1);

            const kitQty = Number(row[3]) || 1;
            const targetHours = Number(row[5]) || 8;

            liveBusinesses.push({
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
        } catch (e) {
          console.warn(`Tab ${tabName} browser fetch failed:`, e);
        }
      })
    );

    if (liveBusinesses.length === 0) {
      throw new Error('Tidak ada data yang berhasil diambil dari Google Spreadsheet.');
    }

    const baseList = currentLocalList.length > 0 ? currentLocalList : loadStoredBusinesses();
    const localMap = new Map<string, Business>();
    for (const b of baseList) {
      if (b && b.name) {
        localMap.set(b.name.trim().toLowerCase(), b);
      }
    }

    const liveNames = new Set(liveBusinesses.map((b) => b.name.trim().toLowerCase()));
    let removedCount = 0;
    let addedCount = 0;

    for (const [normName] of localMap.entries()) {
      if (!liveNames.has(normName)) {
        removedCount++;
      }
    }

    const syncedList: Business[] = liveBusinesses.map((liveBiz) => {
      const normName = liveBiz.name.trim().toLowerCase();
      const existing = localMap.get(normName);
      if (!existing) {
        addedCount++;
        return liveBiz;
      }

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

    persistBusinesses(syncedList);

    return {
      success: true,
      businesses: syncedList,
      addedCount,
      removedCount,
      message: `Sinkronisasi browser selesai: ${syncedList.length} bisnis aktif (${removedCount} dihapus, ${addedCount} ditambah).`,
    };
  } catch (err: any) {
    return {
      success: false,
      businesses: currentLocalList.length > 0 ? currentLocalList : loadStoredBusinesses(),
      addedCount: 0,
      removedCount: 0,
      message: `Gagal sinkronisasi: ${err?.message || err}`,
    };
  }
}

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
 */
export function getTabNameForSdr(sdrName: string | undefined): string {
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
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sdr: targetTab,
        targetTab: targetTab,
        sdrFullName: business.sdr,
        row: row,
        business: business,
      }),
      mode: 'no-cors',
    });

    return {
      success: true,
      message: `Appended row for ${business.name} to Google Sheet tab [${targetTab}]!`,
    };
  } catch (error) {
    console.error('Failed to post to Google Sheets webhook:', error);
    return {
      success: false,
      message: `Could not send to Google Sheets webhook: ${String(error)}`,
    };
  }
}

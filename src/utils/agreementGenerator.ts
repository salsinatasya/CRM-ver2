import { Business } from '../types';
import { getRequiredAgreements } from '../data/agreementTemplates';

/**
 * Downloads the real .docx file (generated directly from the original Google Doc / Word templates)
 * with the business placeholders filled in.
 */
export const downloadAgreementDocx = async (
  business: Business,
  type: 'Mono' | 'Multicam'
): Promise<string> => {
  const cleanName = (business.name || 'Merchant').replace(/[^a-zA-Z0-9]/g, '_');
  const filename = `${cleanName}_Agreement_${type}.docx`;

  try {
    const res = await fetch('/api/agreements/download', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: type.toLowerCase(), business }),
    });

    if (res.ok) {
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      return filename;
    } else {
      console.error('Server returned non-200 for agreement download', res.status);
    }
  } catch (err) {
    console.error('Failed to download agreement docx via API:', err);
  }
  return filename;
};

/**
 * Generates and downloads the required agreement(s) for a business.
 * If kitType is Mono + MC, triggers download of BOTH real .docx agreements!
 */
export const generateAndDownloadAgreement = async (business: Business): Promise<string> => {
  const required = getRequiredAgreements(business);
  const cleanName = (business.name || 'Merchant').replace(/[^a-zA-Z0-9]/g, '_');

  if (required.length === 2) {
    await downloadAgreementDocx(business, 'Mono');
    await new Promise((r) => setTimeout(r, 400));
    await downloadAgreementDocx(business, 'Multicam');
    return `${cleanName}_Agreement_Mono.docx & ${cleanName}_Agreement_Multicam.docx`;
  }

  if (required[0] === 'Multicam') {
    return await downloadAgreementDocx(business, 'Multicam');
  }

  return await downloadAgreementDocx(business, 'Mono');
};

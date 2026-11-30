import React, { useState } from 'react';
import { X, Check, Loader2, FileText, FileCheck } from 'lucide-react';
import { Business } from '../types';
import {
  getRequiredAgreements,
  getFilledMonoParagraphs,
  getFilledMulticamRows,
  AgreementType,
} from '../data/agreementTemplates';

interface AgreementDraftModalProps {
  business: Business | null;
  onClose: () => void;
  onSaveToDrive: (business: Business) => void;
}

export const AgreementDraftModal: React.FC<AgreementDraftModalProps> = ({
  business,
  onClose,
  onSaveToDrive,
}) => {
  if (!business) return null;

  const requiredAgreements = getRequiredAgreements(business);
  const isBoth = requiredAgreements.length === 2;

  const [activeTab, setActiveTab] = useState<AgreementType>(requiredAgreements[0]);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const monoParagraphs = getFilledMonoParagraphs(business);
  const multicamRows = getFilledMulticamRows(business);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await onSaveToDrive(business);
      setIsSaving(false);
      setIsSaved(true);
      setTimeout(() => {
        onClose();
        setIsSaved(false);
      }, 700);
    } catch (e) {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#fcfaee] border border-[#e3d9e3] rounded-[24px] w-full max-w-5xl max-h-[94vh] flex flex-col shadow-2xl overflow-hidden font-sora">
        {/* Modal Header */}
        <div className="bg-[#f7f1ff] border-b border-[#e5e7eb] px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-[#2f173f] flex items-center justify-center text-[#fcfaee]">
              <FileText className="size-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[16px] font-bold text-[#2f173f]">Draft Agreement</h2>
                {isBoth ? (
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-[#904bbb] border border-purple-200 px-2.5 py-0.5 rounded-full">
                    2 Agreements (Mono + MC)
                  </span>
                ) : (
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-[#904bbb]/15 text-[#904bbb] px-2 py-0.5 rounded-full">
                    {activeTab === 'Mono' ? 'Mono Agreement' : 'Multicam Agreement'}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#82718c]">
                Review agreement draft for <span className="font-semibold text-[#2f173f]">{business.name}</span> &bull; Kit:{' '}
                <span className="font-semibold text-[#2f173f]">{business.kitType}</span>
              </p>
            </div>
          </div>

          {/* Top right: ONLY Close button */}
          <button
            onClick={onClose}
            className="size-8 rounded-full bg-white hover:bg-[#ebdff5] text-[#82718c] hover:text-[#2f173f] flex items-center justify-center transition-colors cursor-pointer"
            title="Close"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Tab switchers if Mono + MC */}
        {isBoth && (
          <div className="flex border-b border-[#e5e7eb] bg-[#fbf8fe] px-6 gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('Mono')}
              className={`py-2.5 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer select-none ${
                activeTab === 'Mono'
                  ? 'border-[#2f173f] text-[#2f173f] bg-white rounded-t-lg shadow-xs'
                  : 'border-transparent text-[#82718c] hover:text-[#2f173f] hover:bg-white/60'
              }`}
            >
              <FileText className="size-3.5 text-[#904bbb]" />
              <span>1. Single-Camera (Mono) Agreement</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('Multicam')}
              className={`py-2.5 px-4 text-xs font-bold border-b-2 transition-all flex items-center gap-2 cursor-pointer select-none ${
                activeTab === 'Multicam'
                  ? 'border-[#2f173f] text-[#2f173f] bg-white rounded-t-lg shadow-xs'
                  : 'border-transparent text-[#82718c] hover:text-[#2f173f] hover:bg-white/60'
              }`}
            >
              <FileText className="size-3.5 text-[#904bbb]" />
              <span>2. Multi-Camera (Multicam) Agreement</span>
            </button>
          </div>
        )}

        {/* Modal Scrollable Body - Document Paper Preview matching Word / Google Docs 1:1 */}
        <div className="overflow-y-auto flex-1 p-3 sm:p-6 bg-[#ebe5ed]">
          <div className="max-w-[850px] mx-auto bg-white shadow-xl rounded-sm p-8 sm:p-14 border border-[#d6cfd8]">
            {/* MONO AGREEMENT (Arial, Justified, 11pt) */}
            {activeTab === 'Mono' && (
              <div className="font-sans text-[11pt] leading-[1.3] text-[#000]">
                {/* Running Header */}
                <div className="text-[9.5pt] text-[#555] border-b border-[#1b3a5c] pb-2 mb-6">
                  ATLAS CAPTURE LLC &nbsp; &nbsp; Data Capture Pilot Agreement — Business Mono
                </div>

                {/* Title */}
                <div className="text-center mb-6">
                  <p className="text-[15pt] font-bold text-[#1b3a5c] uppercase">ATLAS CAPTURE LLC</p>
                  <p className="text-[13pt] font-bold text-[#1b3a5c] uppercase">DATA CAPTURE PILOT AGREEMENT</p>
                  <p className="text-[11.5pt] font-bold text-[#222]">Business Capture — Single-Camera (Mono)</p>
                </div>

                {/* Paragraphs */}
                <div className="space-y-3">
                  {monoParagraphs.slice(3).map((para, idx) => {
                    const trimmed = para.trim();
                    if (!trimmed) return null;

                    // Section Heading check (e.g. "1.  Background and Services")
                    const isHeading = /^\d+\.\s+[A-Za-z\s]+$/.test(trimmed);
                    if (isHeading) {
                      return (
                        <h4 key={idx} className="font-bold text-[#1b3a5c] text-[11.5pt] pt-3 pb-0.5">
                          {trimmed}
                        </h4>
                      );
                    }

                    // Signature block
                    if (trimmed.startsWith('IN WITNESS WHEREOF') || trimmed.startsWith('ATLAS CAPTURE LLC') || trimmed.startsWith('VENDOR:')) {
                      return (
                        <div key={idx} className="font-bold pt-2 whitespace-pre-line">
                          {trimmed}
                        </div>
                      );
                    }

                    return (
                      <p key={idx} className="text-justify leading-relaxed text-[#111]">
                        {trimmed}
                      </p>
                    );
                  })}
                </div>

                {/* Footer */}
                <div className="text-[9pt] text-[#777] border-t border-[#ccc] pt-3 mt-10">
                  Confidential — Page
                </div>
              </div>
            )}

            {/* MULTICAM AGREEMENT (Times New Roman, 12pt, Two-Column Borderless Table) */}
            {activeTab === 'Multicam' && (
              <div className="font-serif text-[12pt] leading-[1.25] text-[#000]">
                {/* Running Header */}
                <div className="text-[9.5pt] text-[#555] border-b border-[#1b3a5c] pb-2 mb-6">
                  ATLAS CAPTURE LLC &nbsp; &nbsp; Data Capture Pilot Agreement — Business Multicam
                </div>

                {/* Title */}
                <div className="text-center mb-6">
                  <p className="text-[15pt] font-bold text-[#000] uppercase">ATLAS CAPTURE LLC</p>
                  <p className="text-[13pt] font-bold text-[#000] uppercase">DATA CAPTURE PILOT AGREEMENT</p>
                  <p className="text-[12pt] font-bold text-[#000]">Business Capture — Multi-Camera (Multicam)</p>
                </div>

                {/* Two-Column Side-by-Side Table (Borderless, English & Indonesian) */}
                <table className="w-full border-collapse">
                  <tbody>
                    {multicamRows.map((row, idx) => {
                      const isHeader =
                        /^\d+\.\s+[A-Z\s,]+$/.test(row.en.trim()) ||
                        row.en.startsWith('IN WITNESS WHEREOF');

                      return (
                        <tr key={idx} className="align-top">
                          <td
                            className={`w-1/2 pr-4 pb-3 text-justify text-[#000] ${
                              isHeader ? 'font-bold text-[12pt] pt-3' : 'text-[11pt]'
                            }`}
                          >
                            {row.en ? (
                              row.en.split('\n').map((line, lIdx) => (
                                <p key={lIdx} className={line.trim() ? 'mb-1' : ''}>
                                  {line || '\u00A0'}
                                </p>
                              ))
                            ) : (
                              '\u00A0'
                            )}
                          </td>
                          <td
                            className={`w-1/2 pl-4 pb-3 text-justify text-[#000] ${
                              isHeader ? 'font-bold text-[12pt] pt-3' : 'text-[11pt]'
                            }`}
                          >
                            {row.id ? (
                              row.id.split('\n').map((line, lIdx) => (
                                <p key={lIdx} className={line.trim() ? 'mb-1' : ''}>
                                  {line || '\u00A0'}
                                </p>
                              ))
                            ) : (
                              '\u00A0'
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {/* Footer */}
                <div className="text-[9pt] text-[#777] border-t border-[#ccc] pt-3 mt-10">
                  Confidential — Page
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#f7f1ff] border-t border-[#e5e7eb] px-6 py-4 flex items-center justify-between shrink-0">
          <p className="text-[11px] text-[#82718c]">
            {isBoth
              ? 'Clicking Save will download both Mono and Multicam .docx agreement documents.'
              : 'Clicking Save will download the official .docx agreement document.'}
          </p>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 h-[44px] rounded-full text-xs font-semibold text-[#51425b] hover:bg-[#ebdff5] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving || isSaved}
              className="w-full sm:w-auto bg-[#2f173f] hover:bg-[#432359] active:scale-[0.98] disabled:opacity-80 text-[#fcfaee] font-bold text-[13px] px-8 h-[44px] rounded-full flex items-center justify-center gap-2.5 shadow-md transition-all cursor-pointer select-none"
            >
              {isSaving ? (
                <>
                  <Loader2 className="size-4 animate-spin text-[#904bbb]" />
                  <span>Generating & Downloading...</span>
                </>
              ) : isSaved ? (
                <>
                  <Check className="size-4 text-emerald-400" />
                  <span>Agreement Saved!</span>
                </>
              ) : (
                <>
                  <FileCheck className="size-4 shrink-0 text-[#fcfaee]" />
                  <span>{isBoth ? 'Save Both Agreements Draft' : 'Save Agreement Draft'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

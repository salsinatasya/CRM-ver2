import React, { useState } from 'react';
import { X, FileText, UploadCloud, Calendar, Clock, Check, FileCheck, Trash2 } from 'lucide-react';
import { Business } from '../types';
import { InteractiveDropdown } from './InteractiveDropdown';

interface AddAgreementModalProps {
  business: Business | null;
  onClose: () => void;
  onSaveAgreement: (businessId: string, agreementData: {
    agreementTitle: string;
    agreementDate: string;
    agreementTerm: string;
    agreementFile: string;
  }) => void;
}

export const AddAgreementModal: React.FC<AddAgreementModalProps> = ({
  business,
  onClose,
  onSaveAgreement,
}) => {
  const [agreementTitle, setAgreementTitle] = useState('Merchant Service Agreement (MOU)');
  const [agreementDate, setAgreementDate] = useState('19 Nov 2026');
  const [agreementTerm, setAgreementTerm] = useState('12 Months');
  const [notes, setNotes] = useState('');
  const [uploadedFile, setUploadedFile] = useState<string>(
    business?.agreementFile || ''
  );
  const [isDragging, setIsDragging] = useState(false);

  if (!business) return null;

  const agreementTypeOptions = [
    'Merchant Service Agreement (MOU)',
    'Sales Partnership Agreement',
    'Kit Operations & Maintenance Contract',
    'Commercial SLA & Pricing Agreement',
    'Non-Disclosure Agreement (NDA)',
  ];

  const handleSimulatedUpload = () => {
    const defaultName = `${business.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}_agreement_signed.pdf`;
    setUploadedFile(defaultName);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveAgreement(business.id, {
      agreementTitle,
      agreementDate,
      agreementTerm,
      agreementFile: uploadedFile || `${business.name.toLowerCase().replace(/[^a-z0-9]/g, '_')}_agreement.pdf`,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#fcfaee] border border-[#e3d9e3] rounded-[24px] w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden font-sora">
        {/* Header */}
        <div className="bg-[#f7f1ff] border-b border-[#e5e7eb] px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-[#2f173f] flex items-center justify-center text-[#fcfaee]">
              <FileText className="size-5" />
            </div>
            <div>
              <h2 className="text-[18px] font-bold text-[#2f173f]">Add Agreement</h2>
              <p className="text-[12px] text-[#82718c]">
                For <span className="font-semibold text-[#2f173f]">{business.name}</span> &bull; SDR: {business.sdr}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="size-8 rounded-full bg-white hover:bg-[#ebdff5] text-[#82718c] hover:text-[#2f173f] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-sm text-[#51425b]">
          {/* Agreement Type */}
          <div className="flex flex-col gap-2">
            <label className="text-[12px] font-semibold text-[#2f173f]">
              Agreement Type / Title *
            </label>
            <InteractiveDropdown
              value={agreementTitle}
              onChange={(val) => setAgreementTitle(val)}
              options={agreementTypeOptions.map((opt) => ({ value: opt, label: opt }))}
              placeholder="Pilih jenis agreement"
            />
          </div>

          {/* Date and Term in 2 columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[12px] font-semibold text-[#2f173f] flex items-center gap-1.5">
                <Calendar className="size-3.5 text-[#82718c]" />
                Agreement Date *
              </label>
              <input
                type="text"
                value={agreementDate}
                onChange={(e) => setAgreementDate(e.target.value)}
                placeholder="e.g. 19 Nov 2026"
                className="bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[10px] text-[12px] text-[#2f173f]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[12px] font-semibold text-[#2f173f] flex items-center gap-1.5">
                <Clock className="size-3.5 text-[#82718c]" />
                Validity Term *
              </label>
              <InteractiveDropdown
                value={agreementTerm}
                onChange={(val) => setAgreementTerm(val)}
                options={[
                  { value: '6 Months', label: '6 Months', sublabel: 'Setengah Tahun' },
                  { value: '12 Months', label: '12 Months (1 Year)', sublabel: '1 Tahun' },
                  { value: '24 Months', label: '24 Months (2 Years)', sublabel: '2 Tahun' },
                  { value: 'Indefinite', label: 'Indefinite / Ongoing', sublabel: 'Tanpa Batas Waktu' },
                ]}
                placeholder="Pilih masa berlaku"
              />
            </div>
          </div>

          {/* Document Upload Area */}
          <div className="flex flex-col gap-2">
            <label className="text-[12px] font-semibold text-[#2f173f]">
              Upload Signed Agreement Document (PDF / DOCX) *
            </label>

            {uploadedFile ? (
              <div className="bg-[#fffefa] border border-[#904bbb]/30 rounded-[12px] p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-lg bg-[#f0e6f7] flex items-center justify-center text-[#904bbb]">
                    <FileCheck className="size-5" />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-[#2f173f]">{uploadedFile}</p>
                    <p className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
                      <Check className="size-3" /> Ready to attach (1.8 MB)
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setUploadedFile('')}
                  className="text-[#82718c] hover:text-rose-500 p-1.5 transition-colors cursor-pointer"
                  title="Remove file"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            ) : (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                    setUploadedFile(e.dataTransfer.files[0].name);
                  } else {
                    handleSimulatedUpload();
                  }
                }}
                onClick={handleSimulatedUpload}
                className={`border-2 border-dashed rounded-[14px] p-6 text-center cursor-pointer transition-all ${
                  isDragging
                    ? 'border-[#904bbb] bg-[#f7f1ff]'
                    : 'border-[#d9cfd9] bg-[#fffefa] hover:border-[#904bbb] hover:bg-[#faf6fc]'
                }`}
              >
                <UploadCloud className="size-8 mx-auto text-[#904bbb] mb-2" />
                <p className="text-[12px] font-semibold text-[#2f173f]">
                  Click to select file or drag and drop agreement
                </p>
                <p className="text-[11px] text-[#82718c] mt-1">
                  Supports PDF, DOCX up to 10MB
                </p>
              </div>
            )}
          </div>

          {/* Notes (Optional) */}
          <div className="flex flex-col gap-2">
            <label className="text-[12px] font-semibold text-[#2f173f]">
              Special Clauses / Notes (Optional)
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Rate revision clause after 6 months, exclusivity in area..."
              className="bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] p-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f]"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#e5e7eb]">
            <button
              type="button"
              onClick={onClose}
              className="px-5 h-[44px] rounded-full text-[12px] font-semibold text-[#51425b] hover:bg-[#ebdff5] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[#2f173f] hover:bg-[#432359] active:scale-[0.98] text-[#fcfaee] px-6 h-[44px] rounded-full text-[12px] font-bold shadow-sm transition-all cursor-pointer flex items-center gap-2"
            >
              <FileCheck className="size-4" />
              <span>Save Agreement</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

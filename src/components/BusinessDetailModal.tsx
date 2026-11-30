import React from 'react';
import { X, Building2, User, Calendar, Clock, CreditCard, ShieldCheck, Mail, Phone, MapPin, Edit3, FileCheck, FileText, ExternalLink } from 'lucide-react';
import { Business } from '../types';
import { GOOGLE_DRIVE_FOLDER_URL } from '../data/sheetsData';

interface BusinessDetailModalProps {
  business: Business | null;
  onClose: () => void;
  onEdit: (business: Business) => void;
}

export const BusinessDetailModal: React.FC<BusinessDetailModalProps> = ({
  business,
  onClose,
  onEdit,
}) => {
  if (!business) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in">
      <div className="bg-[#fcfaee] border border-[#e3d9e3] rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-[#f7f1ff] border-b border-[#e5e7eb] px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-xl bg-[#2f173f] flex items-center justify-center text-[#fcfaee]">
              <Building2 className="size-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-sora text-[#2f173f]">{business.name}</h2>
              <p className="text-xs text-[#82718c]">Managed by SDR: {business.sdr}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="size-8 rounded-full bg-white hover:bg-[#ebdff5] text-[#82718c] hover:text-[#2f173f] flex items-center justify-center transition-colors"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-[#51425b]">
          {/* Status & Kit Badge */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white p-3.5 rounded-2xl border border-[#e5e7eb]">
              <span className="text-[11px] text-[#82718c] block mb-1">Kit Type</span>
              <span className="font-bold text-[#2f173f] text-base">{business.kitType}</span>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-[#e5e7eb]">
              <span className="text-[11px] text-[#82718c] block mb-1">Rate</span>
              <span className="font-bold text-[#904bbb] text-base">{business.rate}</span>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-[#e5e7eb]">
              <span className="text-[11px] text-[#82718c] block mb-1">Target Hours</span>
              <span className="font-bold text-[#2f173f] text-base">{business.hours} hrs</span>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-[#e5e7eb]">
              <span className="text-[11px] text-[#82718c] block mb-1">Submission Date</span>
              <span className="font-bold text-[#2f173f] text-sm">{business.submissionDate}</span>
            </div>
          </div>

          {/* Location & Contact */}
          <div className="bg-white p-4 rounded-2xl border border-[#e5e7eb] space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#2f173f] font-sora">
              Location & Contact Details
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-[#82718c] shrink-0" />
                <span>{business.fullAddress || 'No full address specified'} (Postal: {business.postalCode || '—'})</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="size-4 text-[#82718c] shrink-0" />
                <span>{business.email || '—'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="size-4 text-[#82718c] shrink-0" />
                <span>{business.phone || '—'}</span>
              </div>
            </div>
          </div>

          {/* Bank & Legal Identity */}
          <div className="bg-white p-4 rounded-2xl border border-[#e5e7eb] space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#2f173f] font-sora">
              Bank & Verification Info
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-[#82718c] block">Bank Name:</span>
                <span className="font-semibold text-[#2f173f]">{business.bankName || 'BCA'}</span>
              </div>
              <div>
                <span className="text-[#82718c] block">Account Holder:</span>
                <span className="font-semibold text-[#2f173f]">{business.accountHolder || business.name}</span>
              </div>
              <div>
                <span className="text-[#82718c] block">Account Number:</span>
                <span className="font-mono font-semibold text-[#2f173f]">{business.accountNumber || '—'}</span>
              </div>
              <div>
                <span className="text-[#82718c] block">Account Type:</span>
                <span className="font-semibold text-[#2f173f]">{business.accountType || 'Giro'}</span>
              </div>
              <div>
                <span className="text-[#82718c] block">Document ({business.idType || 'KTP'}):</span>
                <span className="font-mono font-semibold text-[#2f173f] block mt-0.5">{business.idNumber || '—'}</span>
                {business.idCardFileName && (
                  <div className="mt-1 flex items-center justify-between gap-1.5 text-[11px] text-[#2f173f] bg-white px-2 py-1 rounded-md border border-[#e5e7eb]">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <FileText className="size-3 text-[#904bbb] shrink-0" />
                      <span className="truncate">{business.idCardFileName}</span>
                    </div>
                    <a
                      href={business.idCardLink || GOOGLE_DRIVE_FOLDER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-[#904bbb] hover:underline font-bold shrink-0 flex items-center gap-0.5 ml-2"
                    >
                      <span>Drive</span>
                      <ExternalLink className="size-2.5" />
                    </a>
                  </div>
                )}
              </div>
              <div>
                <span className="text-[#82718c] block">NPWP:</span>
                <span className="font-mono font-semibold text-[#2f173f]">{business.npwp || 'Not provided'}</span>
                {business.bankProofFileName && (
                  <div className="mt-1 flex items-center justify-between gap-1.5 text-[11px] text-[#2f173f] bg-white px-2 py-1 rounded-md border border-[#e5e7eb]">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <CreditCard className="size-3 text-[#904bbb] shrink-0" />
                      <span className="truncate">{business.bankProofFileName}</span>
                    </div>
                    <a
                      href={business.bankProofLink || GOOGLE_DRIVE_FOLDER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-[#904bbb] hover:underline font-bold shrink-0 flex items-center gap-0.5 ml-2"
                    >
                      <span>Drive</span>
                      <ExternalLink className="size-2.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Agreement Section (if attached) */}
          {business.agreementFile && (
            <div className="bg-emerald-50/40 p-4 rounded-2xl border border-emerald-200 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 font-sora flex items-center gap-1.5">
                  <FileCheck className="size-4 text-emerald-600" />
                  Active Agreement Attached
                </h4>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  {business.agreementTerm || '12 Months'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[#82718c] block">Agreement Title:</span>
                  <span className="font-semibold text-[#2f173f]">{business.agreementTitle || 'Merchant Service Agreement'}</span>
                </div>
                <div>
                  <span className="text-[#82718c] block">Date Signed:</span>
                  <span className="font-semibold text-[#2f173f]">{business.agreementDate || '—'}</span>
                </div>
                <div className="sm:col-span-2 flex items-center justify-between gap-2 mt-1 p-2 bg-white rounded-lg border border-emerald-100">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="size-4 text-emerald-600 shrink-0" />
                    <span className="font-mono text-emerald-900 font-medium truncate">{business.agreementFile}</span>
                    <span className="text-[10px] text-emerald-600 font-bold uppercase">PDF</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#f7f1ff] border-t border-[#e5e7eb] px-6 py-4 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 h-10 rounded-full border border-[#d8cce0] bg-white hover:bg-[#faf5fc] text-xs font-semibold text-[#2f173f] transition-all"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onEdit(business);
            }}
            className="px-5 h-10 rounded-full bg-[#2f173f] hover:bg-[#432359] text-xs font-bold text-[#fcfaee] flex items-center gap-1.5 transition-all shadow-sm"
          >
            <Edit3 className="size-3.5" />
            <span>Edit Entry</span>
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Calendar as CalendarIcon, ChevronDown, ChevronLeft, ChevronRight, UploadCloud, Check, Search, X, FileText, CheckCircle2 } from 'lucide-react';
import { Business, SDR } from '../types';
import { BANK_LIST } from '../data/mockData';
import { GOOGLE_DRIVE_FOLDER_URL } from '../data/sheetsData';
import { InteractiveDropdown } from './InteractiveDropdown';
import { uploadFileDirectlyToDrive } from '../services/sheetService';

interface AddBusinessViewProps {
  sdrs: SDR[];
  onSave: (business: Business) => void;
  onCancel: () => void;
  initialData?: Business | null;
  businesses?: Business[];
  onViewExistingBusiness?: (business: Business) => void;
}

export const AddBusinessView: React.FC<AddBusinessViewProps> = ({
  sdrs,
  onSave,
  onCancel,
  initialData,
  businesses = [],
  onViewExistingBusiness,
}) => {
  // Rates: support single rate and split mono + mc rates
  let defaultMono = '$3.00';
  let defaultMc = '$5.00';
  if (initialData?.rate && initialData.rate.includes('/')) {
    const parts = initialData.rate.split('/');
    if (parts[0]) {
      const n = parseFloat(parts[0].replace(/[^0-9.]/g, ''));
      if (!isNaN(n)) defaultMono = `$${n.toFixed(2)}`;
    }
    if (parts[1]) {
      const n = parseFloat(parts[1].replace(/[^0-9.]/g, ''));
      if (!isNaN(n)) defaultMc = `$${n.toFixed(2)}`;
    }
  }

  // Form State
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    title: 'Store Manager',
    sdr: initialData?.sdr || sdrs[0]?.name || 'Ariel Atila',
    submissionDate: initialData?.submissionDate || '30 Oct 2026',
    kitType: (initialData?.kitType === 'Mono + MC' ? 'Mono + MC' : initialData?.kitType === 'MONO' || initialData?.kitType === 'Mono' ? 'Mono' : 'MC') as 'MC' | 'Mono' | 'Mono + MC',
    targetHours: initialData?.hours || 8,
    kitQuantity: initialData?.kitQuantity !== undefined && initialData?.kitQuantity !== null ? initialData.kitQuantity : 1,
    // Rates: support single rate and split mono + mc rates
    rate: initialData?.rate ? initialData.rate : '$6.00',
    monoRate: defaultMono,
    mcRate: defaultMc,
    city: initialData?.city === '—' ? '' : (initialData?.city || ''),
    postalCode: initialData?.postalCode || '',
    fullAddress: initialData?.fullAddress || '',
    email: initialData?.email || '',
    phone: initialData?.phone ? initialData.phone.replace('+62', '').trim() : '',
    accountHolder: initialData?.accountHolder || '',
    bankName: initialData?.bankName || '',
    accountNumber: initialData?.accountNumber || '',
    accountType: (initialData?.accountType === 'Individual' ? 'Individual' : 'Business') as 'Individual' | 'Business',
    idType: (initialData?.idType || 'KTP') as 'KTP' | 'Driver License' | 'Passport',
    driverLicenseLength: '14 digits' as '14 digits' | '16 digits',
    idNumber: initialData?.idNumber || '',
    npwp: initialData?.npwp || '',
  });

  // UI state for popups
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isBankDropdownOpen, setIsBankDropdownOpen] = useState(false);
  const [bankSearchQuery, setBankSearchQuery] = useState('');

  // Date Picker State
  const [currentCalendarDate, setCurrentCalendarDate] = useState(new Date(2026, 9, 30)); // Oct 30, 2026

  const [uploadedFiles, setUploadedFiles] = useState<{ [key: string]: string }>({
    bankProof: initialData?.bankProofFileName || (initialData ? 'proof_rekening.jpg' : ''),
    idDoc: initialData?.idCardFileName || (initialData ? 'ktp_scan.pdf' : ''),
  });
  const [filePreviews, setFilePreviews] = useState<{ [key: string]: string }>({
    bankProof: initialData?.bankProofPreviewUrl || '',
    idDoc: initialData?.idCardPreviewUrl || '',
  });
  const [fileBase64, setFileBase64] = useState<{ [key: string]: string }>({
    bankProof: initialData?.bankProofBase64 || '',
    idDoc: initialData?.idCardBase64 || '',
  });
  const [driveLinks, setDriveLinks] = useState<{ [key: string]: string }>({
    bankProof: initialData?.bankProofLink || '',
    idDoc: initialData?.idCardLink || '',
  });
  const [isUploading, setIsUploading] = useState<{ [key: string]: boolean }>({
    bankProof: false,
    idDoc: false,
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const calendarRef = useRef<HTMLDivElement>(null);
  const bankDropdownRef = useRef<HTMLDivElement>(null);
  const bankProofInputRef = useRef<HTMLInputElement>(null);
  const idDocInputRef = useRef<HTMLInputElement>(null);

  const handleRealFileSelect = (key: 'bankProof' | 'idDoc', file: File | null) => {
    if (!file) return;
    const formattedSize = file.size > 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.round(file.size / 1024)} KB`;

    setUploadedFiles((prev) => ({
      ...prev,
      [key]: `${file.name} (${formattedSize})`,
    }));

    if (file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setFilePreviews((prev) => ({ ...prev, [key]: url }));
    } else {
      setFilePreviews((prev) => ({ ...prev, [key]: '' }));
    }

    setIsUploading((prev) => ({ ...prev, [key]: true }));

    // Persist uploaded file to backend & forward to Google Drive
    const reader = new FileReader();
    reader.onload = async () => {
      const base64Data = reader.result as string;
      setFileBase64((prev) => ({ ...prev, [key]: base64Data }));

      // 1. Upload to backend (saves to uploads/ and forwards to Drive)
      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename: file.name,
            base64Data,
            mimeType: file.type,
            businessName: formData.name || 'Merchant',
            category: key === 'idDoc' ? 'idCard' : 'bankProof',
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.filename) {
            setUploadedFiles((prev) => ({
              ...prev,
              [key]: data.filename,
            }));
          }
          if (data.driveUrl) {
            setDriveLinks((prev) => ({
              ...prev,
              [key]: data.driveUrl,
            }));
          }
        }
      } catch (e) {
        console.log('Upload to backend failed:', e);
      }

      // 2. Direct browser upload to Google Drive Webhook
      try {
        await uploadFileDirectlyToDrive(
          file.name,
          base64Data,
          file.type,
          key === 'idDoc' ? 'idCard' : 'bankProof',
          `${formData.name || 'Merchant'}_${key === 'idDoc' ? 'ID' : 'BankProof'}`
        );
      } catch (e) {
        console.log('Direct Drive webhook upload failed:', e);
      } finally {
        setIsUploading((prev) => ({ ...prev, [key]: false }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleClearFile = (key: 'bankProof' | 'idDoc', e: React.MouseEvent) => {
    e.stopPropagation();
    setUploadedFiles((prev) => ({ ...prev, [key]: '' }));
    setFilePreviews((prev) => ({ ...prev, [key]: '' }));
    setFileBase64((prev) => ({ ...prev, [key]: '' }));
    setDriveLinks((prev) => ({ ...prev, [key]: '' }));
    if (key === 'bankProof' && bankProofInputRef.current) bankProofInputRef.current.value = '';
    if (key === 'idDoc' && idDocInputRef.current) idDocInputRef.current.value = '';
  };

  // Close popups on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target as Node)) {
        setIsCalendarOpen(false);
      }
      if (bankDropdownRef.current && !bankDropdownRef.current.contains(e.target as Node)) {
        setIsBankDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Format rate to dollar currency ($X.XX)
  const formatDollar = (val: string): string => {
    if (!val) return '$0.00';
    const cleaned = val.replace(/[^0-9.]/g, '');
    const num = parseFloat(cleaned);
    if (isNaN(num)) return '$0.00';
    return `$${num.toFixed(2)}`;
  };

  const handleRateBlur = (field: 'rate' | 'monoRate' | 'mcRate') => {
    setFormData((prev) => ({
      ...prev,
      [field]: formatDollar(prev[field]),
    }));
  };

  const handleRateKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, field: 'rate' | 'monoRate' | 'mcRate') => {
    if (e.key === 'Enter') {
      e.currentTarget.blur();
    }
  };

  // Calendar Helpers
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    setCurrentCalendarDate(new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentCalendarDate(new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth() + 1, 1));
  };

  const selectDate = (day: number) => {
    const selected = new Date(currentCalendarDate.getFullYear(), currentCalendarDate.getMonth(), day);
    const dayStr = day < 10 ? `0${day}` : `${day}`;
    const monthShort = monthNames[selected.getMonth()].slice(0, 3);
    const year = selected.getFullYear();
    const formatted = `${dayStr} ${monthShort} ${year}`;

    setFormData((prev) => ({ ...prev, submissionDate: formatted }));
    setIsCalendarOpen(false);
  };

  const renderCalendarDays = () => {
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay(); // 0 = Sunday
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-8" />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dayStr = day < 10 ? `0${day}` : `${day}`;
      const monthShort = monthNames[month].slice(0, 3);
      const isSelected = formData.submissionDate.includes(`${dayStr} ${monthShort} ${year}`);

      days.push(
        <button
          key={day}
          type="button"
          onClick={() => selectDate(day)}
          className={`h-8 w-8 mx-auto rounded-full text-xs font-semibold font-sora flex items-center justify-center transition-all cursor-pointer ${isSelected
            ? 'bg-[#2f173f] text-[#fcfaee] shadow-sm'
            : 'text-[#2f173f] hover:bg-[#f6f0ef]'
            }`}
        >
          {day}
        </button>
      );
    }
    return days;
  };

  // Filtered banks for bank search
  const filteredBanks = BANK_LIST.filter((b) =>
    b.toLowerCase().includes(bankSearchQuery.toLowerCase())
  );

  // Real-time duplicate detection across fields
  const duplicateInfo = useMemo(() => {
    if (!businesses || businesses.length === 0) return null;

    for (const biz of businesses) {
      if (initialData && biz.id === initialData.id) continue;

      // 1. Business Name
      if (
        formData.name.trim() &&
        biz.name.trim().toLowerCase() === formData.name.trim().toLowerCase()
      ) {
        return {
          field: 'name',
          business: biz,
          title: 'Duplicate data detected',
          message: `“${biz.name}” is already registered. Review the existing business to avoid creating a duplicate.`,
        };
      }

      // 2. Phone Number (normalized without leading 62 or 0)
      const normPhone = (p: string) => (p || '').replace(/[^0-9]/g, '').replace(/^(62|0)/, '');
      const formPhoneNorm = normPhone(formData.phone);
      const bizPhoneNorm = normPhone(biz.phone || '');
      if (formPhoneNorm.length >= 7 && formPhoneNorm === bizPhoneNorm) {
        return {
          field: 'phone',
          business: biz,
          title: 'Duplicate data detected',
          message: `“${biz.name}” is already registered with phone number +62 ${formData.phone}. Review the existing business to avoid creating a duplicate.`,
        };
      }

      // 3. Email
      if (
        formData.email.trim() &&
        biz.email &&
        formData.email.trim().toLowerCase() === biz.email.trim().toLowerCase()
      ) {
        return {
          field: 'email',
          business: biz,
          title: 'Duplicate data detected',
          message: `“${biz.name}” is already registered with email “${formData.email}”. Review the existing business to avoid creating a duplicate.`,
        };
      }

      // 4. Bank Account Number
      const formAcc = formData.accountNumber.trim();
      const bizAcc = (biz.accountNumber || '').trim();
      if (formAcc.length >= 5 && formAcc === bizAcc) {
        return {
          field: 'accountNumber',
          business: biz,
          title: 'Duplicate data detected',
          message: `“${biz.name}” is already registered with account number “${formData.accountNumber}”. Review the existing business to avoid creating a duplicate.`,
        };
      }

      // 5. Identity Document Number
      const formId = formData.idNumber.trim();
      const bizId = (biz.idNumber || '').trim();
      if (formId.length >= 6 && formId === bizId) {
        return {
          field: 'idNumber',
          business: biz,
          title: 'Duplicate data detected',
          message: `“${biz.name}” is already registered with ${formData.idType} number “${formData.idNumber}”. Review the existing business to avoid creating a duplicate.`,
        };
      }

      // 6. NPWP (if provided)
      const formNpwp = formData.npwp.trim();
      const bizNpwp = (biz.npwp || '').trim();
      if (formNpwp.length >= 8 && formNpwp === bizNpwp) {
        return {
          field: 'npwp',
          business: biz,
          title: 'Duplicate data detected',
          message: `“${biz.name}” is already registered with NPWP “${formData.npwp}”. Review the existing business to avoid creating a duplicate.`,
        };
      }
    }

    return null;
  }, [businesses, formData, initialData]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Business name is required';
    if (!formData.sdr.trim()) newErrors.sdr = 'SDR is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.idNumber.trim()) newErrors.idNumber = 'Identity document number is required';

    if (duplicateInfo) {
      newErrors[duplicateInfo.field] = duplicateInfo.title;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const formatRatePart = (val: string, fallback: number) => {
      const cleaned = val ? val.replace(/[^0-9.]/g, '') : '';
      const num = parseFloat(cleaned);
      return !isNaN(num) ? `${num}$` : `${fallback}$`;
    };

    const computedRate = formData.kitType === 'Mono + MC'
      ? `${formatRatePart(formData.monoRate, 3)}/${formatRatePart(formData.mcRate, 5)}`
      : formData.rate;

    const newBusiness: Business = {
      id: initialData?.id || `biz-${Date.now()}`,
      name: formData.name,
      sdr: formData.sdr,
      submissionDate: formData.submissionDate || '30 Oct 2026',
      hours: Number(formData.targetHours) || 8,
      kitType: formData.kitType as any,
      kitQuantity: Number(formData.kitQuantity) || 1,
      rate: computedRate,
      city: formData.city || '—',
      postalCode: formData.postalCode,
      fullAddress: formData.fullAddress,
      email: formData.email,
      phone: formData.phone ? `+62 ${formData.phone}` : '',
      bankName: formData.bankName,
      accountHolder: formData.accountHolder,
      accountNumber: formData.accountNumber,
      accountType: formData.accountType,
      idType: formData.idType,
      idNumber: formData.idNumber,
      idCardLink: driveLinks.idDoc || initialData?.idCardLink || GOOGLE_DRIVE_FOLDER_URL,
      idCardFileName: uploadedFiles.idDoc || undefined,
      idCardPreviewUrl: filePreviews.idDoc || undefined,
      idCardBase64: fileBase64.idDoc || undefined,
      bankProofFileName: uploadedFiles.bankProof || undefined,
      bankProofPreviewUrl: filePreviews.bankProof || undefined,
      bankProofBase64: fileBase64.bankProof || undefined,
      bankProofLink: driveLinks.bankProof || undefined,
      npwp: formData.npwp,
    };

    onSave(newBusiness);
  };

  const handleSimulatedUpload = (key: 'bankProof' | 'idDoc', filename: string) => {
    setUploadedFiles((prev) => ({ ...prev, [key]: filename }));
  };

  return (
    <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-[24px] pt-[24px] pb-[32px] min-w-0 font-sora">
      {/* Sticky Page Header */}
      <div className="sticky top-0 z-30 bg-[#fcfaee] pt-[16px] md:pt-[24px] pb-[16px] -mt-[16px] md:-mt-[24px] flex flex-col gap-[10px] w-full">
        <h1 className="text-[36px] font-bold text-[#2f173f] tracking-[-1.08px] leading-[1.15]">
          {initialData ? 'Edit Business' : 'Add Businesses'}
        </h1>
        <p className="text-[14px] font-normal text-[#82718c] leading-[1.5]">
          Create a business entry. NPWP is optional.
        </p>
      </div>

      {/* Figma 172:342: Notification / Duplicate data */}
      {duplicateInfo && (
        <div className="bg-[#fff4de] border border-[#e5b76a] border-solid flex flex-col gap-[8px] items-start overflow-clip p-[16px] rounded-[12px] w-full animate-in fade-in slide-in-from-top-2 duration-200">
          <p className="font-semibold text-[#754713] text-[14px] tracking-[-0.28px] leading-[20px] font-sora">
            {duplicateInfo.title}
          </p>
          <p className="font-normal text-[#754713] text-[12px] leading-[18px] text-[#754713] font-sora">
            {duplicateInfo.message}
          </p>
          <div className="flex items-start py-[6px]">
            <button
              type="button"
              onClick={() => onViewExistingBusiness?.(duplicateInfo.business)}
              className="font-semibold text-[#754713] text-[12px] underline hover:text-[#52300b] transition-colors cursor-pointer text-left font-sora"
            >
              View existing business
            </button>
          </div>
        </div>
      )}

      {/* SECTION 1: Business details */}
      <div className="bg-[#f6f0ef] flex flex-col xl:flex-row gap-[24px] xl:gap-[32px] items-start p-[24px] xl:p-[28px] rounded-[18px] w-full">
        <div className="w-full xl:w-[220px] shrink-0 flex flex-col gap-[5px] leading-[1.5]">
          <h2 className="text-[18px] font-semibold text-[#2f173f]">Business details</h2>
          <p className="text-[11px] font-normal text-[#82718c]">
            Start with the business and its assigned SDR.
          </p>
        </div>

        <div className="flex-1 w-full flex flex-col gap-[20px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
            {/* Business Name */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                Business Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter business name"
                className={`bg-[#fffefa] border ${duplicateInfo?.field === 'name'
                  ? 'border-[#e5b76a] bg-[#fffdf5] focus:border-[#e5b76a] focus:ring-[#e5b76a]'
                  : errors.name
                    ? 'border-rose-500'
                    : 'border-[#d9cfd9]'
                  } hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all`}
              />
              {duplicateInfo?.field === 'name' ? (
                <span className="text-[11px] font-medium text-[#754713]">
                  Duplicate business name detected
                </span>
              ) : errors.name ? (
                <span className="text-[11px] text-rose-500">{errors.name}</span>
              ) : null}
            </div>

            {/* Title */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Enter title"
                className="bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
            {/* SDR In-Charge */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                SDR In-Charge *
              </label>
              <InteractiveDropdown
                value={formData.sdr}
                onChange={(val) => setFormData({ ...formData, sdr: val })}
                options={sdrs.map((s) => ({
                  value: s.name,
                  label: s.name,
                }))}
                searchable={true}
                searchPlaceholder="Search SDR..."
                placeholder="Select SDR In-Charge"
              />
            </div>

            {/* Submission Date with Interactive Calendar Picker */}
            <div className="flex flex-col gap-[8px] relative" ref={calendarRef}>
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                Submission Date *
              </label>
              <div
                onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                className="w-full bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus-within:border-[#2f173f] focus-within:ring-1 focus-within:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] flex items-center justify-between cursor-pointer transition-all select-none"
              >
                <span>{formData.submissionDate}</span>
                <CalendarIcon className="size-[17px] text-[#2f173f]" />
              </div>

              {/* Figma Companion / Date Picker popup (157:1174) */}
              {isCalendarOpen && (
                <div className="absolute top-[78px] right-0 z-20 w-[320px] bg-white border border-[#d9cfd9] rounded-[18px] p-[18px] shadow-xl animate-in fade-in slide-in-from-top-2">
                  {/* Month Navigation */}
                  <div className="flex items-center justify-between mb-3 px-1">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      className="p-1 text-[#2f173f] hover:text-[#904bbb] hover:bg-[#f6f0ef] rounded-full transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="size-4" />
                    </button>
                    <span className="text-xs font-bold text-[#2f173f] font-sora">
                      {monthNames[currentCalendarDate.getMonth()]} {currentCalendarDate.getFullYear()}
                    </span>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      className="p-1 text-[#2f173f] hover:text-[#904bbb] hover:bg-[#f6f0ef] rounded-full transition-colors cursor-pointer"
                    >
                      <ChevronRight className="size-4" />
                    </button>
                  </div>

                  {/* Day Headers (Su, Mo, Tu, We, Th, Fr, Sa) */}
                  <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-[#82718c] mb-1">
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                      <div key={d}>{d}</div>
                    ))}
                  </div>

                  {/* Calendar Days */}
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {renderCalendarDays()}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: Kit & rate */}
      <div className="bg-[#f6f0ef] flex flex-col xl:flex-row gap-[24px] xl:gap-[32px] items-start p-[24px] xl:p-[28px] rounded-[18px] w-full">
        <div className="w-full xl:w-[220px] shrink-0 flex flex-col gap-[5px] leading-[1.5]">
          <h2 className="text-[18px] font-semibold text-[#2f173f]">Kit & rate</h2>
          <p className="text-[11px] font-normal text-[#82718c]">
            Set the kit allocation and agreed rate.
          </p>
        </div>

        <div className="flex-1 w-full flex flex-col gap-[20px]">
          {/* Choice field: Kit Type */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
              Kit Type *
            </label>
            <div className="flex gap-[8px] items-center w-full">
              {(['MC', 'Mono', 'Mono + MC'] as const).map((type) => (
                <button
                  type="button"
                  key={type}
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      kitType: type,
                      monoRate: prev.monoRate || '$3.00',
                      mcRate: prev.mcRate === '$6.00' ? '$5.00' : (prev.mcRate || '$5.00'),
                    }));
                  }}
                  className={`flex-1 flex items-center justify-center gap-[6px] min-h-[46px] rounded-[10px] px-[8px] py-[12px] text-[11px] font-semibold transition-all cursor-pointer select-none ${formData.kitType === type
                    ? 'bg-[#2f173f] border border-[#2f173f] text-[#fcfaee] shadow-sm'
                    : 'bg-[#fffefa] border border-[#d9cfd9] text-[#2f173f] hover:border-[#904bbb] hover:bg-[#faf5fc]'
                    }`}
                >
                  {formData.kitType === type && <Check className="size-[12px] text-[#fcfaee]" />}
                  <span className="whitespace-nowrap">{type}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
            {/* Target Hours */}
            <div className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between">
                <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                  Target Hours *
                </label>
                <span className="text-[10px] text-[#82718c] font-medium">Max 999 jam</span>
              </div>
              <input
                type="number"
                min={0}
                max={999}
                value={formData.targetHours === 0 ? '' : formData.targetHours}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/\D/g, '').slice(0, 3);
                  setFormData({ ...formData, targetHours: cleaned === '' ? 0 : Number(cleaned) });
                }}
                placeholder="0"
                className="bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all"
              />
            </div>

            {/* Kit Quantity */}
            <div className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between">
                <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                  Kit Quantity *
                </label>
                <span className="text-[10px] text-[#82718c] font-medium">Max 99 unit</span>
              </div>
              <input
                type="number"
                min={0}
                max={99}
                value={formData.kitQuantity === 0 ? '' : formData.kitQuantity}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/\D/g, '').slice(0, 2);
                  setFormData({ ...formData, kitQuantity: cleaned === '' ? 0 : Number(cleaned) });
                }}
                placeholder="0"
                className="bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all"
              />
            </div>
          </div>

          {/* Rate Fields: Dynamically changes if Mono + MC is chosen */}
          {formData.kitType === 'Mono + MC' ? (
            /* Figma 157:8541: Two rate inputs when Mono + MC is selected */
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] animate-in fade-in duration-200">
              <div className="flex flex-col gap-[8px]">
                <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                  Mono Rate ($) *
                </label>
                <input
                  type="text"
                  value={formData.monoRate}
                  onChange={(e) => setFormData({ ...formData, monoRate: e.target.value })}
                  onBlur={() => handleRateBlur('monoRate')}
                  onKeyDown={(e) => handleRateKeyDown(e, 'monoRate')}
                  placeholder="$0.00"
                  className="bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all"
                />
              </div>

              <div className="flex flex-col gap-[8px]">
                <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                  MC Rate ($) *
                </label>
                <input
                  type="text"
                  value={formData.mcRate}
                  onChange={(e) => setFormData({ ...formData, mcRate: e.target.value })}
                  onBlur={() => handleRateBlur('mcRate')}
                  onKeyDown={(e) => handleRateKeyDown(e, 'mcRate')}
                  placeholder="$0.00"
                  className="bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all"
                />
              </div>
            </div>
          ) : (
            /* Single Rate input for MC or Mono */
            <div className="flex flex-col gap-[8px] animate-in fade-in duration-200">
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                Rate ($) *
              </label>
              <input
                type="text"
                value={formData.rate}
                onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
                onBlur={() => handleRateBlur('rate')}
                onKeyDown={(e) => handleRateKeyDown(e, 'rate')}
                placeholder="$0.00"
                className="bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all"
              />
            </div>
          )}
        </div>
      </div>

      {/* SECTION 3: Location & contact */}
      <div className="bg-[#f6f0ef] flex flex-col xl:flex-row gap-[24px] xl:gap-[32px] items-start p-[24px] xl:p-[28px] rounded-[18px] w-full">
        <div className="w-full xl:w-[220px] shrink-0 flex flex-col gap-[5px] leading-[1.5]">
          <h2 className="text-[18px] font-semibold text-[#2f173f]">Location & contact</h2>
          <p className="text-[11px] font-normal text-[#82718c]">
            Where to find and reach this business.
          </p>
        </div>

        <div className="flex-1 w-full flex flex-col gap-[20px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
            {/* City */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">City *</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="Enter city"
                className={`bg-[#fffefa] border ${errors.city ? 'border-rose-500' : 'border-[#d9cfd9]'} hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all`}
              />
              {errors.city && <span className="text-[11px] text-rose-500">{errors.city}</span>}
            </div>

            {/* Postal Code */}
            <div className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between">
                <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">Postal Code *</label>
                <span className="text-[10px] text-[#82718c] font-medium">{formData.postalCode.length}/5 digits</span>
              </div>
              <input
                type="text"
                inputMode="numeric"
                maxLength={5}
                value={formData.postalCode}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/\D/g, '').slice(0, 5);
                  setFormData({ ...formData, postalCode: cleaned });
                }}
                placeholder="e.g. 15111"
                className="bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all"
              />
            </div>
          </div>

          {/* Full Address */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">Full Address *</label>
            <textarea
              rows={2}
              value={formData.fullAddress}
              onChange={(e) => setFormData({ ...formData, fullAddress: e.target.value })}
              placeholder="Street, building, and area"
              className="bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[82px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
            {/* Email */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="business@example.com"
                className={`bg-[#fffefa] border ${duplicateInfo?.field === 'email'
                  ? 'border-[#e5b76a] bg-[#fffdf5] focus:border-[#e5b76a] focus:ring-[#e5b76a]'
                  : 'border-[#d9cfd9]'
                  } hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all`}
              />
              {duplicateInfo?.field === 'email' && (
                <span className="text-[11px] font-medium text-[#754713]">
                  Duplicate email address detected
                </span>
              )}
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between">
                <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">Phone Number *</label>
                <span className="text-[10px] text-[#82718c] font-medium">{formData.phone.length}/13 digits</span>
              </div>
              <div
                className={`flex items-center bg-[#fffefa] border ${duplicateInfo?.field === 'phone'
                  ? 'border-[#e5b76a] bg-[#fffdf5]'
                  : 'border-[#d9cfd9]'
                  } hover:border-[#904bbb] focus-within:border-[#2f173f] focus-within:ring-1 focus-within:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] transition-all`}
              >
                <span className="text-[12px] font-semibold text-[#82718c] pr-2 select-none border-r border-[#d9cfd9] mr-2">+62</span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={13}
                  value={formData.phone}
                  onChange={(e) => {
                    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 13);
                    setFormData({ ...formData, phone: cleaned });
                  }}
                  placeholder="8xxxxxxxxxx"
                  className="w-full text-[12px] text-[#2f173f] placeholder-[#9a8d9f] bg-transparent focus:outline-none"
                />
              </div>
              {duplicateInfo?.field === 'phone' && (
                <span className="text-[11px] font-medium text-[#754713]">
                  Duplicate phone number detected
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: Bank details */}
      <div className="bg-[#f6f0ef] flex flex-col xl:flex-row gap-[24px] xl:gap-[32px] items-start p-[24px] xl:p-[28px] rounded-[18px] w-full">
        <div className="w-full xl:w-[220px] shrink-0 flex flex-col gap-[5px] leading-[1.5]">
          <h2 className="text-[18px] font-semibold text-[#2f173f]">Bank details</h2>
          <p className="text-[11px] font-normal text-[#82718c]">
            Use the business's designated payment account.
          </p>
        </div>

        <div className="flex-1 w-full flex flex-col gap-[20px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
            {/* Account Holder Name */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">Account Holder Name *</label>
              <input
                type="text"
                value={formData.accountHolder}
                onChange={(e) => setFormData({ ...formData, accountHolder: e.target.value })}
                placeholder="Enter account holder name"
                className="bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all"
              />
            </div>

            {/* Bank Name with Search Dropdown (Figma Companion / Bank Dropdown Search 157:1158) */}
            <div className="flex flex-col gap-[8px] relative" ref={bankDropdownRef}>
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">Bank Name *</label>
              <div
                onClick={() => setIsBankDropdownOpen(!isBankDropdownOpen)}
                className="w-full bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white focus-within:border-[#2f173f] focus-within:ring-1 focus-within:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] flex items-center justify-between cursor-pointer transition-all select-none"
              >
                <span className={formData.bankName ? 'text-[#2f173f]' : 'text-[#9a8d9f]'}>
                  {formData.bankName || 'Select bank'}
                </span>
                <ChevronDown className={`size-[16px] transition-transform duration-200 ${isBankDropdownOpen ? 'rotate-180 text-[#904bbb]' : 'text-[#2f173f]'}`} />
              </div>

              {/* Bank Search Dropdown Panel */}
              {isBankDropdownOpen && (
                <div className="absolute top-[78px] left-0 right-0 z-20 bg-white border border-[#d9cfd9] rounded-[14px] shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2">
                  {/* Search Input with search icon and clear */}
                  <div className="p-3 border-b border-[#e5e7eb] flex items-center gap-2 bg-[#fbf9fe]">
                    <Search className="size-4 text-[#82718c] shrink-0" />
                    <input
                      type="text"
                      autoFocus
                      value={bankSearchQuery}
                      onChange={(e) => setBankSearchQuery(e.target.value)}
                      placeholder="Search bank name..."
                      className="w-full text-xs text-[#2f173f] placeholder-[#9a8d9f] bg-transparent focus:outline-none"
                    />
                    {bankSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setBankSearchQuery('')}
                        className="text-[#82718c] hover:text-[#2f173f]"
                      >
                        <X className="size-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Result Hint */}
                  <div className="px-3.5 py-1.5 text-[10px] text-[#82718c] bg-[#f7f1ff] border-b border-[#ebdff5]">
                    {bankSearchQuery
                      ? `Showing results for "${bankSearchQuery}" (${filteredBanks.length} banks)`
                      : 'Popular Indonesian Banks'}
                  </div>

                  {/* Options List */}
                  <div className="max-h-52 overflow-y-auto divide-y divide-[#f3edf9]">
                    {filteredBanks.map((bank) => {
                      const isSelected = formData.bankName === bank;
                      return (
                        <div
                          key={bank}
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, bankName: bank }));
                            setIsBankDropdownOpen(false);
                            setBankSearchQuery('');
                          }}
                          className={`px-3.5 py-2.5 text-xs flex items-center justify-between cursor-pointer transition-colors ${isSelected
                            ? 'bg-[#f7f1ff] text-[#904bbb] font-semibold'
                            : 'text-[#2f173f] hover:bg-[#faf5fc]'
                            }`}
                        >
                          <span>{bank}</span>
                          {isSelected && <Check className="size-3.5 text-[#904bbb]" />}
                        </div>
                      );
                    })}

                    {filteredBanks.length === 0 && (
                      <div className="p-4 text-center text-xs text-[#82718c]">
                        No banks matching "{bankSearchQuery}"
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
            {/* Account Number */}
            <div className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between">
                <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">Account Number *</label>
                <span className="text-[10px] text-[#82718c] font-medium">{formData.accountNumber.length}/18 digits</span>
              </div>
              <input
                type="text"
                inputMode="numeric"
                maxLength={18}
                value={formData.accountNumber}
                onChange={(e) => {
                  const cleaned = e.target.value.replace(/\D/g, '').slice(0, 18);
                  setFormData({ ...formData, accountNumber: cleaned });
                }}
                placeholder="Enter account number"
                className={`bg-[#fffefa] border ${duplicateInfo?.field === 'accountNumber'
                  ? 'border-[#e5b76a] bg-[#fffdf5] focus:border-[#e5b76a] focus:ring-[#e5b76a]'
                  : 'border-[#d9cfd9]'
                  } hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all`}
              />
              {duplicateInfo?.field === 'accountNumber' && (
                <span className="text-[11px] font-medium text-[#754713]">
                  Duplicate bank account number detected
                </span>
              )}
            </div>

            {/* Account Type: Exactly 2 options (Individual or Business) */}
            <div className="flex flex-col gap-[8px]">
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">Account Type *</label>
              <InteractiveDropdown
                value={formData.accountType}
                onChange={(val) => setFormData({ ...formData, accountType: val as 'Individual' | 'Business' })}
                options={[
                  { value: 'Individual', label: 'Individual' },
                  { value: 'Business', label: 'Business' },
                ]}
                placeholder="Pilih tipe rekening"
              />
            </div>
          </div>

          {/* Proof of Bank Account Upload */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">Proof of Bank Account *</label>
            <input
              type="file"
              ref={bankProofInputRef}
              accept="image/png,image/jpeg,image/webp,application/pdf"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleRealFileSelect('bankProof', file);
              }}
            />
            {uploadedFiles.bankProof ? (
              <div className="bg-[#fffefa] border border-[#d9cfd9] rounded-[10px] p-[14px] flex items-center justify-between gap-[12px]">
                <div className="flex items-center gap-[12px] min-w-0">
                  {filePreviews.bankProof ? (
                    <img
                      src={filePreviews.bankProof}
                      alt="Bank proof preview"
                      className="size-[48px] rounded-[8px] object-cover border border-[#e5e7eb] shrink-0"
                    />
                  ) : (
                    <div className="size-[48px] rounded-[8px] bg-[#faf5fc] border border-[#e5d5f2] flex items-center justify-center shrink-0">
                      <FileText className="size-[22px] text-[#904bbb]" />
                    </div>
                  )}
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-[13px] font-semibold text-[#2f173f] truncate">
                        {uploadedFiles.bankProof}
                      </p>
                      {isUploading.bankProof ? (
                        <span className="text-[10px] text-amber-600 font-medium">Mengunggah...</span>
                      ) : (
                        <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                      <button
                        type="button"
                        onClick={() => bankProofInputRef.current?.click()}
                        className="text-[11px] text-[#904bbb] hover:underline font-medium text-left cursor-pointer"
                      >
                        Pilih file lain
                      </button>
                      <a
                        href={driveLinks.bankProof || GOOGLE_DRIVE_FOLDER_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-emerald-700 hover:text-emerald-800 hover:underline font-semibold flex items-center gap-1"
                      >
                        Buka di Google Drive ↗
                      </a>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => handleClearFile('bankProof', e)}
                  className="p-1.5 rounded-full hover:bg-[#eae1cd] text-[#82718c] hover:text-[#2f173f] transition-colors shrink-0"
                  title="Hapus file"
                >
                  <X className="size-4" />
                </button>
              </div>
            ) : (
              <div
                onClick={() => bankProofInputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const f = e.dataTransfer.files?.[0];
                  if (f) handleRealFileSelect('bankProof', f);
                }}
                className="bg-[#fffefa] border border-[#d9cfd9] border-dashed hover:border-[#904bbb] hover:bg-[#faf5fc] rounded-[10px] min-h-[112px] p-[16px] flex flex-col gap-[6px] items-center justify-center cursor-pointer transition-all select-none group"
              >
                <UploadCloud className="size-[20px] text-[#2f173f] group-hover:scale-110 transition-transform" />
                <p className="text-[12px] font-semibold text-[#2f173f] text-center leading-[1.5]">
                  Klik untuk pilih atau tarik foto buku tabungan/m-banking
                </p>
                <p className="text-[11px] font-normal text-[#82718c] text-center leading-[1.5]">
                  JPG, PNG, atau PDF hingga 5 MB
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 5: Identity documents */}
      <div className="bg-[#f6f0ef] flex flex-col xl:flex-row gap-[24px] xl:gap-[32px] items-start p-[24px] xl:p-[28px] rounded-[18px] w-full">
        <div className="w-full xl:w-[220px] shrink-0 flex flex-col gap-[5px] leading-[1.5]">
          <h2 className="text-[18px] font-semibold text-[#2f173f]">Identity documents</h2>
          <p className="text-[11px] font-normal text-[#82718c]">
            Choose the identity document type and upload the required files.
          </p>
        </div>

        <div className="flex-1 w-full flex flex-col gap-[20px]">
          {/* Choice field: Document Type */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
              Identity Document Type *
            </label>
            <div className="flex gap-[8px] items-center w-full">
              {(['KTP', 'Driver License', 'Passport'] as const).map((doc) => (
                <button
                  type="button"
                  key={doc}
                  onClick={() => {
                    let cleaned = formData.idNumber;
                    if (doc === 'KTP') {
                      cleaned = cleaned.replace(/\D/g, '').slice(0, 16);
                    } else if (doc === 'Driver License') {
                      const maxL = formData.driverLicenseLength === '14 digits' ? 14 : 16;
                      cleaned = cleaned.replace(/\D/g, '').slice(0, maxL);
                    } else if (doc === 'Passport') {
                      cleaned = cleaned.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 9);
                    }
                    setFormData({ ...formData, idType: doc, idNumber: cleaned });
                  }}
                  className={`flex-1 flex items-center justify-center gap-[6px] min-h-[46px] rounded-[10px] px-[8px] py-[12px] text-[11px] font-semibold transition-all cursor-pointer select-none ${formData.idType === doc
                    ? 'bg-[#2f173f] border border-[#2f173f] text-[#fcfaee] shadow-sm'
                    : 'bg-[#fffefa] border border-[#d9cfd9] text-[#2f173f] hover:border-[#904bbb] hover:bg-[#faf5fc]'
                    }`}
                >
                  {formData.idType === doc && <Check className="size-[12px] text-[#fcfaee]" />}
                  <span className="whitespace-nowrap">{doc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Sub-choice: License length (14 digits vs 16 digits) - Figma 157:8429 */}
          {formData.idType === 'Driver License' && (
            <div className="flex flex-col gap-[8px] animate-in fade-in duration-200">
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                License length *
              </label>
              <div className="flex gap-[8px] items-center w-full">
                {(['14 digits', '16 digits'] as const).map((len) => (
                  <button
                    type="button"
                    key={len}
                    onClick={() => {
                      const maxL = len === '14 digits' ? 14 : 16;
                      const cleaned = formData.idNumber.replace(/\D/g, '').slice(0, maxL);
                      setFormData({ ...formData, driverLicenseLength: len, idNumber: cleaned });
                    }}
                    className={`flex-1 flex items-center justify-center gap-[6px] min-h-[46px] rounded-[10px] px-[8px] py-[12px] text-[11px] font-semibold transition-all cursor-pointer select-none ${formData.driverLicenseLength === len
                      ? 'bg-[#2f173f] border border-[#2f173f] text-[#fcfaee] shadow-sm'
                      : 'bg-[#fffefa] border border-[#d9cfd9] text-[#2f173f] hover:border-[#904bbb] hover:bg-[#faf5fc]'
                      }`}
                  >
                    {formData.driverLicenseLength === len && <Check className="size-[12px] text-[#fcfaee]" />}
                    <span className="whitespace-nowrap">{len}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ID Number input with contextual label & placeholder */}
          <div className="flex flex-col gap-[8px]">
            <div className="flex items-center justify-between">
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                {formData.idType === 'KTP'
                  ? 'NIK *'
                  : formData.idType === 'Driver License'
                    ? 'License number *'
                    : 'Passport number *'}
              </label>
              <span className="text-[10px] text-[#82718c] font-medium">
                {formData.idType === 'KTP'
                  ? `${formData.idNumber.length}/16 digits`
                  : formData.idType === 'Driver License'
                    ? `${formData.idNumber.length}/${formData.driverLicenseLength === '14 digits' ? '14' : '16'} digits`
                    : `${formData.idNumber.length}/9 chars`}
              </span>
            </div>
            <input
              type="text"
              inputMode={formData.idType === 'Passport' ? 'text' : 'numeric'}
              maxLength={
                formData.idType === 'KTP'
                  ? 16
                  : formData.idType === 'Driver License'
                    ? formData.driverLicenseLength === '14 digits' ? 14 : 16
                    : 9
              }
              value={formData.idNumber}
              onChange={(e) => {
                let val = e.target.value;
                if (formData.idType === 'KTP') {
                  val = val.replace(/\D/g, '').slice(0, 16);
                } else if (formData.idType === 'Driver License') {
                  const maxL = formData.driverLicenseLength === '14 digits' ? 14 : 16;
                  val = val.replace(/\D/g, '').slice(0, maxL);
                } else {
                  val = val.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 9);
                }
                setFormData({ ...formData, idNumber: val });
              }}
              placeholder={
                formData.idType === 'KTP'
                  ? 'Enter 16-digit NIK'
                  : formData.idType === 'Driver License'
                    ? `Enter ${formData.driverLicenseLength} number`
                    : 'Enter passport number'
              }
              className={`bg-[#fffefa] border ${duplicateInfo?.field === 'idNumber'
                ? 'border-[#e5b76a] bg-[#fffdf5] focus:border-[#e5b76a] focus:ring-[#e5b76a]'
                : errors.idNumber
                  ? 'border-rose-500'
                  : 'border-[#d9cfd9]'
                } hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all`}
            />
            {duplicateInfo?.field === 'idNumber' ? (
              <span className="text-[11px] font-medium text-[#754713]">
                Duplicate {formData.idType} document number detected
              </span>
            ) : errors.idNumber ? (
              <span className="text-[11px] text-rose-500">{errors.idNumber}</span>
            ) : (
              <p className="text-[11px] font-normal text-[#82718c] leading-[1.5]">
                {formData.idType === 'KTP'
                  ? 'Use the 16-digit number on the KTP.'
                  : formData.idType === 'Driver License'
                    ? 'Match the selected length exactly.'
                    : 'Use the official passport number.'}
              </p>
            )}
          </div>

          {/* Document upload */}
          <div className="flex flex-col gap-[8px]">
            <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
              {formData.idType === 'Driver License' ? 'License (SIM) Document Upload *' : `${formData.idType} Document Upload *`}
            </label>
            <input
              type="file"
              ref={idDocInputRef}
              accept="image/png,image/jpeg,image/webp,application/pdf"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleRealFileSelect('idDoc', file);
              }}
            />
            {uploadedFiles.idDoc ? (
              <div className="bg-[#fffefa] border border-[#d9cfd9] rounded-[10px] p-[14px] flex items-center justify-between gap-[12px]">
                <div className="flex items-center gap-[12px] min-w-0">
                  {filePreviews.idDoc ? (
                    <img
                      src={filePreviews.idDoc}
                      alt={`${formData.idType} preview`}
                      className="size-[48px] rounded-[8px] object-cover border border-[#e5e7eb] shrink-0"
                    />
                  ) : (
                    <div className="size-[48px] rounded-[8px] bg-[#faf5fc] border border-[#e5d5f2] flex items-center justify-center shrink-0">
                      <FileText className="size-[22px] text-[#904bbb]" />
                    </div>
                  )}
                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-[13px] font-semibold text-[#2f173f] truncate">
                        {uploadedFiles.idDoc}
                      </p>
                      {isUploading.idDoc ? (
                        <span className="text-[10px] text-amber-600 font-medium">Mengunggah...</span>
                      ) : (
                        <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                      <button
                        type="button"
                        onClick={() => idDocInputRef.current?.click()}
                        className="text-[11px] text-[#904bbb] hover:underline font-medium text-left cursor-pointer"
                      >
                        Pilih file lain
                      </button>
                      <a
                        href={driveLinks.idDoc || GOOGLE_DRIVE_FOLDER_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-emerald-700 hover:text-emerald-800 hover:underline font-semibold flex items-center gap-1"
                      >
                        Buka di Google Drive ↗
                      </a>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => handleClearFile('idDoc', e)}
                  className="p-1.5 rounded-full hover:bg-[#eae1cd] text-[#82718c] hover:text-[#2f173f] transition-colors shrink-0"
                  title="Hapus file"
                >
                  <X className="size-4" />
                </button>
              </div>
            ) : (
              <div
                onClick={() => idDocInputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const f = e.dataTransfer.files?.[0];
                  if (f) handleRealFileSelect('idDoc', f);
                }}
                className="bg-[#fffefa] border border-[#d9cfd9] border-dashed hover:border-[#904bbb] hover:bg-[#faf5fc] rounded-[10px] min-h-[112px] p-[16px] flex flex-col gap-[6px] items-center justify-center cursor-pointer transition-all select-none group"
              >
                <UploadCloud className="size-[20px] text-[#2f173f] group-hover:scale-110 transition-transform" />
                <p className="text-[12px] font-semibold text-[#2f173f] text-center leading-[1.5]">
                  Klik untuk pilih atau tarik dokumen {formData.idType === 'Driver License' ? 'SIM' : formData.idType === 'Passport' ? 'Paspor' : 'KTP'}
                </p>
                <p className="text-[11px] font-normal text-[#82718c] text-center leading-[1.5]">
                  PDF, JPG, atau PNG hingga 5 MB
                </p>
              </div>
            )}
          </div>

          {/* NPWP (Optional) */}
          <div className="flex flex-col gap-[8px]">
            <div className="flex items-center justify-between">
              <label className="text-[12px] font-semibold text-[#2f173f] leading-[1.5]">
                NPWP (Optional)
              </label>
              {formData.npwp.length > 0 && (
                <span className="text-[10px] text-[#82718c] font-medium">
                  {formData.npwp.length}/16 digits
                </span>
              )}
            </div>
            <input
              type="text"
              inputMode="numeric"
              maxLength={16}
              value={formData.npwp}
              onChange={(e) => {
                const cleaned = e.target.value.replace(/\D/g, '').slice(0, 16);
                setFormData({ ...formData, npwp: cleaned });
              }}
              placeholder="Enter 15 or 16-digit NPWP number"
              className={`bg-[#fffefa] border ${duplicateInfo?.field === 'npwp'
                ? 'border-[#e5b76a] bg-[#fffdf5] focus:border-[#e5b76a] focus:ring-[#e5b76a]'
                : 'border-[#d9cfd9]'
                } hover:border-[#904bbb] hover:bg-white focus:outline-none focus:border-[#2f173f] focus:ring-1 focus:ring-[#2f173f] rounded-[10px] min-h-[48px] px-[14px] py-[12px] text-[12px] text-[#2f173f] placeholder-[#9a8d9f] transition-all`}
            />
            {duplicateInfo?.field === 'npwp' && (
              <span className="text-[11px] font-medium text-[#754713]">
                Duplicate NPWP detected
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Review and save (Form actions) */}
      <div className="flex flex-col gap-[16px] w-full pt-[8px]">
        <p className="text-[11px] font-normal text-[#82718c] leading-[1.5]">
          All fields marked * are required before saving.
        </p>

        <div className="flex gap-[12px] items-center justify-end w-full">
          <button
            type="button"
            onClick={onCancel}
            className="bg-[#fcfaee] border border-[#d9cfd9] hover:bg-[#eae1cd] hover:border-[#bfb6ba] active:scale-[0.98] transition-all h-[48px] px-[24px] min-w-[120px] rounded-[99px] text-[13px] font-semibold text-[#2f173f] cursor-pointer select-none"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isUploading.bankProof || isUploading.idDoc}
            className={`border transition-all h-[48px] px-[24px] min-w-[120px] rounded-[99px] text-[13px] font-semibold select-none shadow-sm ${
              isUploading.bankProof || isUploading.idDoc
                ? 'bg-[#82718c] border-[#82718c] text-[#fcfaee] opacity-70 cursor-not-allowed'
                : 'bg-[#2f173f] border-[#2f173f] hover:bg-[#432359] hover:border-[#432359] text-[#fcfaee] active:scale-[0.98] cursor-pointer'
            }`}
          >
            {isUploading.bankProof || isUploading.idDoc ? 'Uploading...' : 'Save Business'}
          </button>
        </div>
      </div>
    </form>
  );
};

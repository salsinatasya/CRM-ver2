import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Plus, Search, Edit3, FilePlus, MoreHorizontal, Eye, Trash2, FileCheck, SlidersHorizontal, ChevronDown, RefreshCw } from 'lucide-react';
import { Business } from '../types';
import { InteractiveDropdown } from './InteractiveDropdown';

interface AllBusinessesViewProps {
  businesses: Business[];
  onAddBusiness: () => void;
  onEditBusiness?: (business: Business) => void;
  onDeleteBusiness?: (id: string) => void;
  onViewBusiness?: (business: Business) => void;
  onOpenAgreementDraft?: (business: Business) => void;
  onSyncSheets?: () => void;
  isSyncing?: boolean;
  lastSyncTime?: string;
}

export const AllBusinessesView: React.FC<AllBusinessesViewProps> = ({
  businesses,
  onAddBusiness,
  onEditBusiness,
  onDeleteBusiness,
  onViewBusiness,
  onOpenAgreementDraft,
  onSyncSheets,
  isSyncing = false,
  lastSyncTime,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  // Filter state
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedSdr, setSelectedSdr] = useState<string>('ALL');
  const [selectedKitType, setSelectedKitType] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<'ALL' | 'running' | 'stopped'>('ALL');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(25);

  const filterRef = useRef<HTMLDivElement>(null);
  const actionMenuRef = useRef<HTMLDivElement>(null);

  // Click outside to close filter popover & action menus
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setIsFilterOpen(false);
      }
      if (actionMenuRef.current && !actionMenuRef.current.contains(e.target as Node)) {
        setActiveMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Unique lists for filter options
  const sdrList = useMemo(() => {
    const s = new Set<string>();
    businesses.forEach((b) => {
      if (b.sdr && b.sdr.trim()) s.add(b.sdr.trim());
    });
    return Array.from(s).sort();
  }, [businesses]);

  const kitTypeList = useMemo(() => {
    const s = new Set<string>();
    businesses.forEach((b) => {
      if (b.kitType && b.kitType.trim()) s.add(b.kitType.trim());
    });
    return Array.from(s).sort();
  }, [businesses]);

  const hasActiveFilters = selectedSdr !== 'ALL' || selectedKitType !== 'ALL' || selectedStatus !== 'ALL';
  const activeFilterCount = (selectedSdr !== 'ALL' ? 1 : 0) + (selectedKitType !== 'ALL' ? 1 : 0) + (selectedStatus !== 'ALL' ? 1 : 0);

  const filteredBusinesses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return businesses.filter((b) => {
      const matchesSearch =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.sdr.toLowerCase().includes(q) ||
        b.kitType.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        (b.phone && b.phone.includes(q)) ||
        (b.bankName && b.bankName.toLowerCase().includes(q));

      const matchesSdr =
        selectedSdr === 'ALL' ||
        b.sdr.toLowerCase() === selectedSdr.toLowerCase() ||
        b.sdr.toLowerCase().includes(selectedSdr.toLowerCase()) ||
        selectedSdr.toLowerCase().includes(b.sdr.toLowerCase());

      const matchesKit =
        selectedKitType === 'ALL' ||
        b.kitType.toLowerCase() === selectedKitType.toLowerCase();

      // Status check: running vs stopped
      const isRunning = b.status ? b.status === 'running' : (Boolean(b.hours && b.hours > 0) || Boolean(b.kitType));
      const matchesStatus =
        selectedStatus === 'ALL' ||
        (selectedStatus === 'running' && isRunning) ||
        (selectedStatus === 'stopped' && !isRunning);

      return matchesSearch && matchesSdr && matchesKit && matchesStatus;
    });
  }, [businesses, searchQuery, selectedSdr, selectedKitType, selectedStatus]);

  // Reset page when filters or search change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedSdr, selectedKitType, selectedStatus]);

  const totalPages = pageSize > 0 ? Math.ceil(filteredBusinesses.length / pageSize) : 1;
  const paginatedBusinesses = useMemo(() => {
    if (pageSize === 0) return filteredBusinesses;
    const start = (currentPage - 1) * pageSize;
    return filteredBusinesses.slice(start, start + pageSize);
  }, [filteredBusinesses, currentPage, pageSize]);

  return (
    <div className="flex-1 flex flex-col gap-[20px] sm:gap-[24px] pt-[8px] md:pt-[24px] pb-[20px] min-w-0 font-sora">
      {/* Sticky Page Header */}
      <div className="md:sticky md:top-0 z-30 bg-[#fcfaee] pt-[8px] md:pt-[24px] pb-[12px] sm:pb-[16px] -mt-[8px] md:-mt-[24px] flex flex-col gap-[14px] sm:gap-[20px] w-full">
        {/* Page introduction */}
        <div className="flex flex-col gap-[6px] sm:gap-[10px] w-full">
          <h1 className="text-[28px] sm:text-[36px] font-bold text-[#2f173f] tracking-[-1.08px] leading-[1.15]">
            All Businesses
          </h1>
          <p className="text-[13px] sm:text-[14px] font-normal text-[#82718c] leading-[1.5]">
            Showing {filteredBusinesses.length} of {businesses.length} businesses entries
          </p>
        </div>

        {/* Business tools: Add Business, Search, and Filter */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-[10px] sm:gap-[16px] w-full">
          {/* Add Business Button */}
          <button
            onClick={onAddBusiness}
            className="bg-[#2f173f] hover:bg-[#432359] active:scale-[0.98] transition-all text-[#fcfaee] font-bold text-[12px] sm:text-[13px] px-[16px] sm:px-[20px] h-[44px] sm:h-[48px] rounded-[99px] flex items-center gap-[6px] sm:gap-[8px] shrink-0 cursor-pointer select-none"
          >
            <Plus className="size-[15px] sm:size-[16px] shrink-0 text-[#fcfaee]" />
            <span className="whitespace-nowrap">Add Business</span>
          </button>

          {/* Search businesses input */}
          <div className="bg-white border border-[#e5e7eb] hover:border-[#bfb6ba] focus-within:border-[#904bbb] focus-within:ring-2 focus-within:ring-[#904bbb]/15 transition-all flex flex-1 items-center gap-[10px] sm:gap-[12px] h-[44px] sm:h-[48px] min-w-[140px] px-[14px] sm:px-[18px] rounded-[99px]">
            <Search className="size-[16px] sm:size-[18px] text-[#9a8d9f] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search"
              className="w-full text-[12px] sm:text-[13px] text-[#2f173f] placeholder-[#9a8d9f] bg-transparent focus:outline-none"
            />
          </div>

          {/* Filter Button & Popover */}
          <div className="relative" ref={filterRef}>
            <button
              type="button"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`border ${hasActiveFilters
                ? 'bg-[#2f173f] text-[#fcfaee] border-[#2f173f]'
                : 'bg-white border-[#e5e7eb] text-[#2f173f] hover:border-[#bfb6ba]'
                } hover:scale-[1.02] active:scale-[0.98] transition-all font-semibold text-[12px] sm:text-[13px] px-[14px] sm:px-[18px] h-[44px] sm:h-[48px] rounded-[99px] flex items-center gap-[6px] sm:gap-[8px] shrink-0 cursor-pointer select-none`}
            >
              <SlidersHorizontal className={`size-[15px] sm:size-[16px] shrink-0 ${hasActiveFilters ? 'text-[#fcfaee]' : 'text-[#82718c]'}`} />
              <span>Filter</span>
              {hasActiveFilters && (
                <span className="bg-[#904bbb] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center leading-none">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Filter Popover */}
            {isFilterOpen && (
              <div className="absolute right-0 sm:left-0 top-[56px] z-50 w-[290px] bg-white border border-[#e5e7eb] rounded-[18px] p-5 shadow-xl animate-in fade-in slide-in-from-top-2 font-sora">
                <div className="flex items-center justify-between pb-3 border-b border-[#f0ebf0] mb-4">
                  <h4 className="text-[14px] font-bold text-[#2f173f]">Filter Businesses</h4>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSdr('ALL');
                        setSelectedKitType('ALL');
                        setSelectedStatus('ALL');
                      }}
                      className="text-[11px] font-semibold text-[#904bbb] hover:underline cursor-pointer"
                    >
                      Reset All
                    </button>
                  )}
                </div>

                <div className="space-y-3.5">
                  {/* SDR */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-[#82718c] uppercase tracking-wider">
                      SDR In-Charge
                    </label>
                    <InteractiveDropdown
                      value={selectedSdr}
                      onChange={(val) => setSelectedSdr(val)}
                      options={[
                        { value: 'ALL', label: 'All SDRs' },
                        ...sdrList.map((sdr) => ({ value: sdr, label: sdr })),
                      ]}
                      searchable={sdrList.length > 5}
                      searchPlaceholder="Cari SDR..."
                      size="sm"
                    />
                  </div>

                  {/* Kit Type */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-[#82718c] uppercase tracking-wider">
                      Kit Type
                    </label>
                    <InteractiveDropdown
                      value={selectedKitType}
                      onChange={(val) => setSelectedKitType(val)}
                      options={[
                        { value: 'ALL', label: 'All Kit Types' },
                        ...kitTypeList.map((kit) => ({ value: kit, label: kit })),
                      ]}
                      size="sm"
                    />
                  </div>

                  {/* Status */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-[#82718c] uppercase tracking-wider">
                      Status
                    </label>
                    <InteractiveDropdown
                      value={selectedStatus}
                      onChange={(val) => setSelectedStatus(val as 'ALL' | 'running' | 'stopped')}
                      options={[
                        { value: 'ALL', label: 'All Status' },
                        { value: 'running', label: 'Running', sublabel: 'Aktif' },
                        { value: 'stopped', label: 'Stopped', sublabel: 'Non-aktif' },
                      ]}
                      size="sm"
                    />
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#f0ebf0]">
                  <button
                    type="button"
                    onClick={() => setIsFilterOpen(false)}
                    className="w-full bg-[#2f173f] hover:bg-[#432359] text-[#fcfaee] font-semibold text-[12px] h-[38px] rounded-[10px] transition-all cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sync with Google Sheets Button */}
          {onSyncSheets && (
            <button
              type="button"
              onClick={onSyncSheets}
              disabled={isSyncing}
              title={lastSyncTime ? `Terakhir sinkron: ${lastSyncTime}. Klik untuk refresh/sinkronisasi dengan Google Sheets.` : "Sinkronisasi dua arah dengan Google Sheets"}
              className="bg-white border border-[#e5e7eb] hover:border-[#904bbb] hover:bg-[#faf6fd] text-[#2f173f] hover:text-[#904bbb] active:scale-[0.98] transition-all font-semibold text-[12px] sm:text-[13px] px-[14px] sm:px-[18px] h-[44px] sm:h-[48px] rounded-[99px] flex items-center gap-[6px] sm:gap-[8px] shrink-0 cursor-pointer select-none disabled:opacity-60"
            >
              <RefreshCw className={`size-[15px] sm:size-[16px] shrink-0 text-[#904bbb] ${isSyncing ? 'animate-spin' : ''}`} />
              <span className="hidden md:inline">{isSyncing ? 'Syncing...' : 'Sync Sheets'}</span>
              <span className="md:hidden">{isSyncing ? '...' : 'Sync'}</span>
            </button>
          )}
        </div>

        {/* Active Filter Badges */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-normal text-[#82718c]">Filters:</span>
            {selectedSdr !== 'ALL' && (
              <span className="inline-flex items-center gap-1.5 bg-[#f3edf9] text-[#2f173f] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#e5d8f0]">
                SDR: {selectedSdr}
                <button
                  type="button"
                  onClick={() => setSelectedSdr('ALL')}
                  className="hover:text-rose-600 font-bold ml-0.5 cursor-pointer"
                >
                  ✕
                </button>
              </span>
            )}
            {selectedKitType !== 'ALL' && (
              <span className="inline-flex items-center gap-1.5 bg-[#f3edf9] text-[#2f173f] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#e5d8f0]">
                Kit: {selectedKitType}
                <button
                  type="button"
                  onClick={() => setSelectedKitType('ALL')}
                  className="hover:text-rose-600 font-bold ml-0.5 cursor-pointer"
                >
                  ✕
                </button>
              </span>
            )}
            {selectedStatus !== 'ALL' && (
              <span className="inline-flex items-center gap-1.5 bg-[#f3edf9] text-[#2f173f] text-[11px] font-semibold px-2.5 py-1 rounded-full border border-[#e5d8f0]">
                Status: {selectedStatus === 'running' ? 'Running' : 'Stopped'}
                <button
                  type="button"
                  onClick={() => setSelectedStatus('ALL')}
                  className="hover:text-rose-600 font-bold ml-0.5 cursor-pointer"
                >
                  ✕
                </button>
              </span>
            )}
          </div>
        )}
      </div>

      {/* All businesses table (Figma 73:1632 on Phone & 157:8912 on Desktop) */}
      <div className="bg-white border border-[#e5e7eb] rounded-[18px] md:rounded-[20px] overflow-hidden w-full shadow-sm">
        <div className="overflow-x-auto">
          <div className="min-w-[940px] w-full">
            {/* Column headings */}
            <div className="bg-[#f7f1ff] flex items-center px-4 md:px-6 min-h-[56px] md:min-h-[60px] text-[11px] font-bold uppercase tracking-wider text-[#2f173f] font-sora gap-4 border-b border-[#e5e7eb]">
              <div className="flex-[1_0_0] min-w-[180px]">Business Name</div>
              <div className="w-[125px] shrink-0">SDR</div>
              <div className="w-[130px] shrink-0">Submission Date</div>
              <div className="w-[55px] shrink-0 text-right">Hours</div>
              <div className="w-[105px] shrink-0">Kit Type</div>
              <div className="w-[65px] shrink-0 text-right">Rate</div>
              <div className="w-[95px] shrink-0 text-center">Status</div>
              <div className="w-[80px] shrink-0">City</div>
              <div className="w-[95px] shrink-0 text-right pr-2">Actions</div>
            </div>

            {/* Business rows (generous 72px row height) */}
            <div className="divide-y divide-[#e5e7eb]">
              {paginatedBusinesses.map((biz) => {
                const isRunning = biz.status
                  ? biz.status === 'running'
                  : Boolean((biz.hours && biz.hours > 0) || (biz.kitType && biz.kitType.length > 0));

                return (
                  <div
                    key={biz.id}
                    className="flex items-center px-4 md:px-6 min-h-[64px] md:min-h-[72px] text-[13px] hover:bg-[#faf7fc] transition-colors gap-4 group"
                  >
                    {/* Business Name */}
                    <div
                      onClick={() => onViewBusiness?.(biz)}
                      className="flex-[1_0_0] min-w-[180px] font-bold text-[#2f173f] hover:text-[#904bbb] cursor-pointer transition-colors"
                      title={biz.name}
                    >
                      <span className="truncate block font-semibold">{biz.name}</span>
                    </div>

                    {/* SDR */}
                    <div className="w-[125px] shrink-0 font-normal text-[#51425b]" title={biz.sdr}>
                      <span className="truncate block">{biz.sdr || '—'}</span>
                    </div>

                    {/* Submission Date */}
                    <div className="w-[130px] shrink-0 font-normal text-[#82718c] text-[12px]">
                      {biz.submissionDate || '—'}
                    </div>

                    {/* Hours */}
                    <div className="w-[55px] shrink-0 text-right font-normal text-[#51425b]">
                      {biz.hours ? `${biz.hours}h` : '—'}
                    </div>

                    {/* Hardware / Kit Type */}
                    <div className="w-[105px] shrink-0">
                      <span className="inline-block bg-[#f7f1ff] text-[#2f173f] border border-[#e5d8f0] px-2.5 py-1 rounded-[6px] font-semibold text-[11px] truncate max-w-full">
                        {biz.kitType || 'MC'}
                      </span>
                    </div>

                    {/* Rate */}
                    <div className="w-[65px] shrink-0 text-right font-bold text-[#2f173f] text-[12px]">
                      {biz.kitType === 'Mono + MC'
                        ? (biz.rate?.includes('(Mono)') ? '3$/5$' : (biz.rate || '3$/5$'))
                        : biz.rate || '$6.00'}
                    </div>

                    {/* Status: Running vs Stopped */}
                    <div className="w-[95px] shrink-0 flex items-center justify-center">
                      {isRunning ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Running
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-zinc-100 text-zinc-600 border border-zinc-200">
                          <span className="size-1.5 rounded-full bg-zinc-400" />
                          Stopped
                        </span>
                      )}
                    </div>

                    {/* City */}
                    <div className="w-[80px] shrink-0 font-normal text-[#82718c] text-[12px] truncate">
                      {biz.city || '—'}
                    </div>

                    {/* Actions */}
                    <div className="w-[95px] shrink-0 flex items-center justify-end gap-1.5 pr-2">
                      <button
                        title="Edit Business"
                        onClick={() => onEditBusiness?.(biz)}
                        className="text-[#51425b] hover:text-[#904bbb] hover:bg-[#ebdff5] rounded-lg p-1.5 transition-all cursor-pointer"
                      >
                        <Edit3 className="size-[15px]" />
                      </button>
                      <button
                        title={biz.agreementSavedToDrive || biz.agreementFile ? "View Agreement Draft" : "Draft Agreement"}
                        onClick={() => onOpenAgreementDraft?.(biz)}
                        className="text-[#51425b] hover:text-[#904bbb] hover:bg-[#ebdff5] rounded-lg p-1.5 transition-all cursor-pointer relative"
                      >
                        {biz.agreementSavedToDrive || biz.agreementFile ? (
                          <FileCheck className="size-[15px] text-emerald-600" />
                        ) : (
                          <FilePlus className="size-[15px]" />
                        )}
                        {(biz.agreementSavedToDrive || biz.agreementFile) && (
                          <span className="absolute top-0.5 right-0.5 size-2 rounded-full bg-emerald-500 ring-2 ring-white" />
                        )}
                      </button>
                      <div className="relative" ref={activeMenuId === biz.id ? actionMenuRef : undefined}>
                        <button
                          title="Options"
                          onClick={() => setActiveMenuId(activeMenuId === biz.id ? null : biz.id)}
                          className="text-[#51425b] hover:text-[#904bbb] hover:bg-[#ebdff5] rounded-lg p-1.5 transition-all cursor-pointer"
                        >
                          <MoreHorizontal className="size-[15px]" />
                        </button>

                        {activeMenuId === biz.id && (
                          <div
                            className="absolute right-0 top-full mt-1.5 z-40 w-48 bg-white rounded-xl shadow-xl border border-[#e5e7eb] py-1.5 flex flex-col font-sora animate-in fade-in"
                            onMouseLeave={() => setActiveMenuId(null)}
                          >
                            <button
                              onClick={() => {
                                onViewBusiness?.(biz);
                                setActiveMenuId(null);
                              }}
                              className="flex items-center gap-2 px-3.5 py-2 text-xs text-[#2f173f] hover:bg-[#f7f1ff] font-medium text-left cursor-pointer transition-colors"
                            >
                              <Eye className="size-3.5 text-[#82718c]" />
                              View Details
                            </button>
                            <button
                              onClick={() => {
                                onOpenAgreementDraft?.(biz);
                                setActiveMenuId(null);
                              }}
                              className="flex items-center gap-2 px-3.5 py-2 text-xs text-[#2f173f] hover:bg-[#f7f1ff] font-medium text-left cursor-pointer transition-colors"
                            >
                              <FilePlus className="size-3.5 text-[#82718c]" />
                              {biz.agreementSavedToDrive || biz.agreementFile ? 'View Agreement Draft' : 'Draft Agreement'}
                            </button>
                            <button
                              onClick={() => {
                                onEditBusiness?.(biz);
                                setActiveMenuId(null);
                              }}
                              className="flex items-center gap-2 px-3.5 py-2 text-xs text-[#2f173f] hover:bg-[#f7f1ff] font-medium text-left cursor-pointer transition-colors"
                            >
                              <Edit3 className="size-3.5 text-[#82718c]" />
                              Edit Business
                            </button>
                            {onDeleteBusiness && (
                              <button
                                onClick={() => {
                                  if (confirm(`Hapus ${biz.name}? Data bisnis ini juga akan dihapus dari Google Spreadsheet.`)) {
                                    onDeleteBusiness(biz.id);
                                  }
                                  setActiveMenuId(null);
                                }}
                                className="flex items-center gap-2 px-3.5 py-2 text-xs text-rose-600 hover:bg-rose-50 font-medium text-left cursor-pointer transition-colors border-t border-[#f0ebf0] mt-1 pt-1.5"
                              >
                                <Trash2 className="size-3.5 text-rose-500" />
                                Delete Entry
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredBusinesses.length === 0 && (
                <div className="py-16 text-center text-[#82718c] text-[13px] flex flex-col items-center justify-center gap-2">
                  <p className="font-semibold text-[#2f173f]">Tidak ada bisnis yang cocok</p>
                  <p className="text-xs text-[#82718c]">Coba ubah kata kunci pencarian atau reset filter.</p>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSdr('ALL');
                        setSelectedKitType('ALL');
                        setSelectedStatus('ALL');
                      }}
                      className="mt-2 text-xs font-semibold text-[#904bbb] hover:underline cursor-pointer"
                    >
                      Reset Semua Filter
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Table Pagination Footer */}
        {filteredBusinesses.length > 0 && (
          <div className="bg-[#fcfaee] px-4 md:px-6 py-3.5 border-t border-[#e5e7eb] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#82718c] font-sora">
            <div className="flex items-center gap-2">
              <span>Menampilkan</span>
              <div className="w-[125px]">
                <InteractiveDropdown
                  value={String(pageSize)}
                  onChange={(val) => {
                    setPageSize(Number(val));
                    setCurrentPage(1);
                  }}
                  options={[
                    { value: '15', label: '15 baris' },
                    { value: '25', label: '25 baris' },
                    { value: '50', label: '50 baris' },
                    { value: '100', label: '100 baris' },
                    { value: '0', label: `Semua (${filteredBusinesses.length})` },
                  ]}
                  size="sm"
                />
              </div>
              <span className="hidden sm:inline">
                {pageSize > 0
                  ? `(Baris ${(currentPage - 1) * pageSize + 1} - ${Math.min(currentPage * pageSize, filteredBusinesses.length)} dari ${filteredBusinesses.length})`
                  : `dari ${filteredBusinesses.length} bisnis`}
              </span>
            </div>

            {pageSize > 0 && totalPages > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1.5 rounded-lg border border-[#d9cfd9] bg-white hover:bg-[#faf7fc] disabled:opacity-40 disabled:cursor-not-allowed font-semibold text-[#2f173f] transition-colors cursor-pointer"
                >
                  Prev
                </button>
                <span className="px-2 font-semibold text-[#2f173f]">
                  Halaman {currentPage} dari {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1.5 rounded-lg border border-[#d9cfd9] bg-white hover:bg-[#faf7fc] disabled:opacity-40 disabled:cursor-not-allowed font-semibold text-[#2f173f] transition-colors cursor-pointer"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Table / Scroll Guidance (Figma 73:1763) */}
      <div className="flex md:hidden flex-col gap-2 w-full pt-3 pb-1">
        <div className="w-full h-[6px] bg-[#e5e7eb] rounded-full overflow-hidden">
          <div className="w-[55%] h-full bg-[#904bbb] rounded-full" />
        </div>
        <p className="text-[12px] text-[#82718c] text-center font-normal">
          Swipe horizontally to view all columns and actions
        </p>
      </div>
    </div>
  );
};

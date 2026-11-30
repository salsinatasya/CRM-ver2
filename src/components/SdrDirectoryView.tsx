import React, { useState, useRef, useEffect } from 'react';
import { MoreHorizontal, Building, Phone } from 'lucide-react';
import { SDR } from '../types';

interface SdrDirectoryViewProps {
  sdrs: SDR[];
  onSelectSdr?: (sdr: SDR) => void;
}

export const SdrDirectoryView: React.FC<SdrDirectoryViewProps> = ({ sdrs, onSelectSdr }) => {
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActiveMenuId(null);
      }
    };
    if (activeMenuId) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeMenuId]);

  const totalActiveSdrs = sdrs.length;
  const runningBusinessesTotal = sdrs.reduce((acc, curr) => acc + curr.runningBusinesses, 0);
  const totalPortofolio = sdrs.reduce((acc, curr) => acc + curr.totalBusinesses, 0);

  return (
    <div className="flex-1 flex flex-col gap-[24px] pt-[24px] pb-[20px] min-w-0 font-sora">
      {/* Sticky Page Header */}
      <div className="md:sticky md:top-0 z-30 bg-[#fcfaee] pt-[8px] md:pt-[24px] pb-[16px] -mt-[8px] md:-mt-[24px] flex flex-col gap-[8px] sm:gap-[10px] w-full">
        <h1 className="text-[28px] sm:text-[36px] font-bold text-[#2f173f] tracking-[-1.08px] leading-[1.15]">
          SDR Directory
        </h1>
        <p className="text-[13px] sm:text-[14px] font-normal text-[#82718c] leading-[1.5]">
          SDR roster and managed business portfolios in Tangerang
        </p>
      </div>

      {/* Portfolio overview (Overview metrics - 2 cols on Phone matching Figma 73:176) */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-[12px] sm:gap-[16px] w-full">
        {/* Metric 1 */}
        <div className="border border-[#d9cfd9] rounded-[18px] p-[16px] sm:p-[20px] min-h-[96px] sm:min-h-[130px] flex flex-col gap-[8px] sm:gap-[12px] bg-transparent">
          <p className="text-[11px] sm:text-[12px] font-normal text-[#82718c] leading-[1.4]">
            Total Active SDRs
          </p>
          <p className="text-[32px] sm:text-[42px] font-bold text-[#2f173f] tracking-[-1.26px] leading-[1.1] whitespace-nowrap">
            {totalActiveSdrs}
          </p>
        </div>

        {/* Metric 2 */}
        <div className="border border-[#d9cfd9] rounded-[18px] p-[16px] sm:p-[20px] min-h-[96px] sm:min-h-[130px] flex flex-col gap-[8px] sm:gap-[12px] bg-transparent">
          <p className="text-[11px] sm:text-[12px] font-normal text-[#82718c] leading-[1.4]">
            Running Businesses
          </p>
          <p className="text-[32px] sm:text-[42px] font-bold text-[#904bbb] tracking-[-1.26px] leading-[1.1] whitespace-nowrap">
            {runningBusinessesTotal}
          </p>
        </div>

        {/* Metric 3 (Spans 2 cols on Phone matching Figma 73:200) */}
        <div className="col-span-2 md:col-span-1 border border-[#d9cfd9] rounded-[18px] p-[16px] sm:p-[20px] min-h-[96px] sm:min-h-[130px] flex flex-col gap-[8px] sm:gap-[12px] bg-transparent">
          <p className="text-[11px] sm:text-[12px] font-normal text-[#82718c] leading-[1.4]">
            Total Portofolio Businesses
          </p>
          <p className="text-[32px] sm:text-[42px] font-bold text-[#fa500f] tracking-[-1.26px] leading-[1.1] whitespace-nowrap">
            {totalPortofolio}
          </p>
        </div>
      </div>

      {/* SDR roster (Figma 73:206 - 145px card on Phone) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[16px] sm:gap-[20px] w-full">
        {sdrs.map((sdr) => (
          <div
            key={sdr.id}
            className="bg-[#f6f0ef] border border-transparent hover:border-[#dbcbe8] rounded-[18px] p-4 sm:p-[20px] min-h-[145px] flex flex-col justify-between gap-3 sm:gap-[16px] transition-all hover:shadow-sm"
          >
            {/* SDR identity */}
            <div className="flex items-center gap-[12px] w-full">
              <div className="bg-[#2f173f] rounded-[99px] size-[35px] flex items-center justify-center shrink-0 text-white">
                <svg viewBox="0 0 24 24" className="size-[20px]" fill="none" stroke="currentColor">
                  <path
                    d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="7" r="4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <div className="flex flex-col flex-1 min-w-0">
                <p className="text-[13px] font-bold text-[#2f173f] truncate">
                  {sdr.name}
                </p>
                <p className="text-[10px] font-normal text-[#82718c] truncate">
                  {sdr.role}
                </p>
              </div>

              <div className="relative shrink-0" ref={activeMenuId === sdr.id ? menuRef : undefined}>
                <button
                  onClick={() => setActiveMenuId(activeMenuId === sdr.id ? null : sdr.id)}
                  className="text-[#2f173f] hover:text-[#904bbb] hover:scale-110 active:scale-95 transition-all p-1 cursor-pointer"
                >
                  <MoreHorizontal className="size-[20px]" />
                </button>

                {activeMenuId === sdr.id && (
                  <div
                    className="absolute right-0 top-7 z-20 w-44 bg-white rounded-xl shadow-lg border border-[#e5e7eb] py-1.5 flex flex-col font-sora"
                    onMouseLeave={() => setActiveMenuId(null)}
                  >
                    <button
                      onClick={() => {
                        onSelectSdr?.(sdr);
                        setActiveMenuId(null);
                      }}
                      className="flex items-center gap-2 px-3.5 py-2 text-xs text-[#2f173f] hover:bg-[#f7f1ff] font-medium text-left cursor-pointer transition-colors"
                    >
                      <Building className="size-3.5 text-[#82718c]" />
                      Filter Businesses
                    </button>
                    <button
                      onClick={() => {
                        alert(`Calling ${sdr.name}...`);
                        setActiveMenuId(null);
                      }}
                      className="flex items-center gap-2 px-3.5 py-2 text-xs text-[#2f173f] hover:bg-[#f7f1ff] font-medium text-left cursor-pointer transition-colors"
                    >
                      <Phone className="size-3.5 text-[#82718c]" />
                      Call SDR
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Business counts (Figma 73:212 - Rectangle 5642) */}
            <div className="bg-[#fcfaee] rounded-[10px] px-3.5 py-2.5 flex items-center justify-between w-full h-[60px]">
              <div className="flex flex-col min-w-0">
                <p className="text-[10px] font-normal text-[#82718c] leading-tight">
                  Total Businesses
                </p>
                <p className="text-[22px] font-bold text-[#fa500f] leading-none mt-1">
                  {sdr.totalBusinesses}
                </p>
              </div>

              <div className="flex flex-col min-w-0 text-right">
                <p className="text-[10px] font-normal text-[#82718c] leading-tight">
                  Running Businesses
                </p>
                <p className="text-[22px] font-bold text-[#904bbb] leading-none mt-1">
                  {sdr.runningBusinesses}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

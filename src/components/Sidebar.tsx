import React, { useState, useRef, useEffect } from 'react';
import { UsersRound, Building2, Sliders, LogOut, Menu, X } from 'lucide-react';
import { NavItem } from '../types';
import { AtlasLogo } from './AtlasLogo';

interface SidebarProps {
  currentNav: NavItem;
  onNavigate: (item: NavItem) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentNav, onNavigate, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileNavRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (mobileNavRef.current && !mobileNavRef.current.contains(e.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };
    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  const navItems = [
    {
      id: 'sdr-directory' as NavItem,
      label: 'SDR Directory',
      icon: UsersRound,
    },
    {
      id: 'all-businesses' as NavItem,
      label: 'All Businesses',
      icon: Building2,
    },
    {
      id: 'profile-settings' as NavItem,
      label: 'Profile Settings',
      icon: Sliders,
    },
  ];

  return (
    <>
      {/* Phone View: Header / Dynamic Island (Figma 73:177 & 73:1213) */}
      <header className="md:hidden w-full max-w-[417px] mx-auto sticky top-3 z-40" ref={mobileNavRef}>
        <div className="bg-[#fcfaee] border border-[#e3d9e3] rounded-[24px] px-5 py-3.5 h-[77px] flex items-center justify-between shadow-[4px_4px_30px_2px_rgba(0,0,0,0.06)] relative">
          {/* Brand / Original Logo with Wordmark (Figma 73:178) */}
          <div className="flex items-center">
            <AtlasLogo size="sm" showWordmark={true} />
          </div>

          {/* Navigation control: Menu toggle (Figma 73:188 / 73:190) */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="size-[44px] rounded-full flex items-center justify-center text-[#2f173f] hover:bg-[#eae1cd] active:scale-95 transition-all cursor-pointer select-none"
          >
            {isMobileMenuOpen ? (
              <X className="size-[22px] text-[#2f173f]" />
            ) : (
              <Menu className="size-[22px] text-[#2f173f]" />
            )}
          </button>

          {/* Dropdown / Main (Figma 73:1213) */}
          {isMobileMenuOpen && (
            <div className="absolute left-0 right-0 top-[85px] z-50 bg-[#fcfaee] border border-[#e3d9e3] rounded-[24px] p-2 shadow-xl flex flex-col gap-1 animate-in fade-in slide-in-from-top-2 font-sora">
              {navItems.map((item) => {
                const isActive = currentNav === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center h-[48px] px-4 rounded-[14px] text-[14px] font-semibold font-sora transition-all text-left w-full cursor-pointer select-none ${
                      isActive
                        ? 'bg-[#2f173f] text-[#fcfaee] shadow-sm'
                        : 'text-[#2f173f] hover:bg-[#eae1cd] active:scale-[0.98]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}

              {/* Logout (Figma 73:1220) */}
              <button
                onClick={() => {
                  onLogout();
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center h-[48px] px-4 rounded-[14px] text-[14px] font-semibold font-sora transition-all text-left w-full text-[#904bbb] hover:bg-[#f6ebfa] hover:text-[#7b3aa5] active:scale-[0.98] cursor-pointer select-none"
              >
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Desktop & Tablet Floating Side Island (>= md) */}
      <aside className="hidden md:block w-full xl:w-[232px] md:w-[132px] shrink-0 sticky top-4 xl:top-8 z-30">
        <div className="bg-[#fcfaee] border border-[#e3d9e3] rounded-[24px] xl:rounded-[36px] p-[12px] xl:p-[18px] flex flex-col gap-[12px] xl:gap-[28px] shadow-[4px_4px_30px_2px_rgba(0,0,0,0.05)]">
          {/* Brand */}
          <div className="flex items-center justify-center py-[6px] xl:py-[12px] shrink-0">
            <div className="hidden xl:block">
              <AtlasLogo size="md" showWordmark={true} />
            </div>
            <div className="block xl:hidden">
              <AtlasLogo size="sm" showWordmark={false} />
            </div>
          </div>

          {/* Navigation destinations */}
          <nav className="flex flex-col gap-[8px] flex-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex flex-col xl:flex-row items-center justify-center xl:justify-start gap-[6px] xl:gap-[10px] min-h-[52px] xl:h-[52px] md:h-[71px] px-[8px] xl:px-[14px] rounded-[14px] text-[10px] xl:text-[12px] font-semibold font-sora leading-[1.3] xl:leading-[1.5] transition-all duration-200 text-center xl:text-left w-full cursor-pointer select-none ${
                    isActive
                      ? 'bg-[#2f173f] text-[#fcfaee] shadow-sm'
                      : 'bg-[#fcfaee] text-[#2f173f] hover:bg-[#eae1cd] active:scale-[0.98]'
                  }`}
                >
                  <Icon className={`size-[18px] xl:size-[18px] md:size-[20px] shrink-0 ${isActive ? 'text-[#fcfaee]' : 'text-[#2f173f]'}`} />
                  <span className="truncate max-w-[92px] xl:max-w-none">{item.label}</span>
                </button>
              );
            })}

            {/* Logout */}
            <button
              onClick={onLogout}
              className="flex flex-col xl:flex-row items-center justify-center xl:justify-start gap-[6px] xl:gap-[10px] min-h-[52px] xl:h-[52px] md:h-[71px] px-[8px] xl:px-[14px] rounded-[14px] text-[10px] xl:text-[12px] font-semibold font-sora leading-[1.3] xl:leading-[1.5] transition-all duration-200 text-center xl:text-left w-full text-[#904bbb] hover:bg-[#f6ebfa] hover:text-[#7b3aa5] active:scale-[0.98] cursor-pointer select-none"
            >
              <LogOut className="size-[18px] xl:size-[18px] md:size-[20px] shrink-0 text-[#904bbb]" />
              <span className="truncate max-w-[92px] xl:max-w-none">Logout</span>
            </button>
          </nav>
        </div>
      </aside>
    </>
  );
};

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Search, X } from 'lucide-react';

export interface DropdownOption {
  value: string;
  label: string;
  sublabel?: string;
  icon?: React.ReactNode;
}

export interface InteractiveDropdownProps {
  value: string;
  onChange: (value: string) => void;
  options: (DropdownOption | string)[];
  placeholder?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  size?: 'sm' | 'md';
  className?: string;
  buttonClassName?: string;
  menuClassName?: string;
  align?: 'left' | 'right';
  disabled?: boolean;
  clearable?: boolean;
  onClear?: () => void;
}

export const InteractiveDropdown: React.FC<InteractiveDropdownProps> = ({
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  searchable = false,
  searchPlaceholder = 'Search...',
  size = 'md',
  className = '',
  buttonClassName = '',
  menuClassName = '',
  align = 'left',
  disabled = false,
  clearable = false,
  onClear,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Normalize options to DropdownOption format
  const normalizedOptions: DropdownOption[] = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );

  // Find currently selected option
  const selectedOption = normalizedOptions.find((opt) => opt.value === value);

  // Filter options based on search query
  const filteredOptions = normalizedOptions.filter((opt) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      opt.label.toLowerCase().includes(query) ||
      (opt.sublabel && opt.sublabel.toLowerCase().includes(query)) ||
      opt.value.toLowerCase().includes(query)
    );
  });

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchable && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
    if (!isOpen) {
      setSearchQuery('');
    }
  }, [isOpen, searchable]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const isSmall = size === 'sm';

  return (
    <div
      ref={dropdownRef}
      onKeyDown={handleKeyDown}
      className={`relative inline-block w-full font-sora ${className}`}
    >
      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between gap-2 transition-all cursor-pointer select-none text-left ${
          isSmall
            ? 'h-[34px] px-3 py-1 text-xs rounded-lg'
            : 'min-h-[48px] px-[14px] py-[12px] text-[12px] rounded-[10px]'
        } ${
          disabled
            ? 'bg-[#f0ebf0] text-[#a090a8] border border-[#d9cfd9] cursor-not-allowed opacity-60'
            : isOpen
            ? 'bg-white border-[#2f173f] ring-1 ring-[#2f173f] text-[#2f173f] shadow-sm'
            : 'bg-[#fffefa] border border-[#d9cfd9] hover:border-[#904bbb] hover:bg-white text-[#2f173f]'
        } ${buttonClassName}`}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {selectedOption?.icon && (
            <span className="shrink-0 text-[#82718c]">{selectedOption.icon}</span>
          )}
          <span
            className={`truncate ${
              selectedOption ? 'font-semibold text-[#2f173f]' : 'text-[#9a8d9f] font-normal'
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          {selectedOption?.sublabel && (
            <span className="text-[11px] text-[#82718c] font-normal shrink-0 hidden sm:inline">
              ({selectedOption.sublabel})
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {clearable && selectedOption && (
            <span
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                onClear?.();
                onChange('');
              }}
              className="p-0.5 rounded-full hover:bg-[#eae1cd] text-[#82718c] hover:text-[#2f173f] transition-colors cursor-pointer"
            >
              <X className="size-3.5" />
            </span>
          )}
          <ChevronDown
            className={`transition-transform duration-200 shrink-0 ${
              isSmall ? 'size-3.5' : 'size-4'
            } ${isOpen ? 'rotate-180 text-[#904bbb]' : 'text-[#82718c]'}`}
          />
        </div>
      </button>

      {/* Dropdown Menu Popover */}
      {isOpen && (
        <div
          className={`absolute ${
            align === 'right' ? 'right-0' : 'left-0'
          } top-full mt-1.5 z-50 w-full min-w-[200px] bg-white border border-[#e5e7eb] rounded-[14px] shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150 ${menuClassName}`}
        >
          {/* Optional Search Bar */}
          {searchable && (
            <div className="p-2.5 border-b border-[#f0ebf0] bg-[#faf7fc] flex items-center gap-2">
              <Search className="size-3.5 text-[#82718c] shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full text-xs text-[#2f173f] placeholder-[#9a8d9f] bg-transparent focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-[#82718c] hover:text-[#2f173f] p-0.5"
                >
                  <X className="size-3" />
                </button>
              )}
            </div>
          )}

          {/* Options List */}
          <div className="max-h-56 overflow-y-auto py-1 divide-y divide-[#f7f3f9]/70">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setIsOpen(false);
                    }}
                    className={`w-full px-3.5 py-2.5 text-left text-xs font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#f7f1ff] text-[#904bbb] font-bold'
                        : 'text-[#2f173f] hover:bg-[#faf7fc]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      {opt.icon && <span className="shrink-0">{opt.icon}</span>}
                      <span className="truncate">{opt.label}</span>
                      {opt.sublabel && (
                        <span className="text-[10px] text-[#82718c] font-normal truncate">
                          ({opt.sublabel})
                        </span>
                      )}
                    </div>
                    {isSelected && (
                      <Check className="size-3.5 text-[#904bbb] shrink-0 font-bold" />
                    )}
                  </button>
                );
              })
            ) : (
              <div className="px-4 py-3 text-center text-xs text-[#82718c]">
                Tidak ada pilihan ditemukan
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

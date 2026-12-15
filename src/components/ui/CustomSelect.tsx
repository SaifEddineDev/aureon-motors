import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  sublabel?: string;
  icon?: React.ReactNode;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  buttonClassName?: string;
  label?: string;
  icon?: React.ReactNode;
  size?: 'sm' | 'md';
  direction?: 'down' | 'up';
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  value,
  onChange,
  options,
  placeholder = 'Select option',
  className = '',
  buttonClassName = '',
  label,
  icon,
  size = 'md',
  direction = 'down'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (val: string) => {
    onChange(val);
    setIsOpen(false);
  };

  const isSmall = size === 'sm';

  return (
    <div
      ref={containerRef}
      className={`relative inline-block text-left transition-all ${
        isOpen ? 'z-[70]' : 'z-10'
      } ${className}`}
    >
      {label && (
        <label className="block text-[10px] font-mono uppercase tracking-wider text-[#929292] mb-1">
          {label}
        </label>
      )}

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between gap-2.5 bg-[#090909]/95 hover:bg-[#151515] text-[#F5F3EF] border transition-all duration-200 cursor-pointer rounded-xs focus:outline-none ${
          isOpen
            ? 'border-[#B49A75] ring-1 ring-[#B49A75]/50 shadow-[0_0_15px_rgba(180,154,117,0.15)]'
            : 'border-white/[0.12] hover:border-white/[0.25]'
        } ${
          isSmall ? 'px-2.5 py-1.5 text-[11px]' : 'px-3.5 py-2 text-xs'
        } ${buttonClassName}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-2 truncate font-mono">
          {icon && <span className="text-[#B49A75] shrink-0">{icon}</span>}
          {selectedOption?.icon && <span className="shrink-0">{selectedOption.icon}</span>}
          <span className="truncate font-medium">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#B49A75] shrink-0 transition-transform duration-200 ${
            direction === 'up'
              ? isOpen
                ? 'rotate-0'
                : 'rotate-180'
              : isOpen
              ? 'rotate-180'
              : 'rotate-0'
          }`}
        />
      </button>

      {/* Floating Options Menu */}
      {isOpen && (
        <div
          className={`absolute ${
            direction === 'up' ? 'bottom-full mb-2' : 'top-full mt-1.5'
          } left-0 z-[80] w-full min-w-[190px] bg-[#111111]/98 backdrop-blur-2xl border border-[#B49A75]/50 rounded-sm shadow-[0_12px_45px_rgba(0,0,0,0.95)] overflow-hidden py-1 animate-fadeIn max-h-64 overflow-y-auto`}
          role="listbox"
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(option.value)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-left font-mono text-[11px] transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#B49A75]/20 text-[#F5F3EF] font-semibold border-l-2 border-[#B49A75]'
                    : 'text-[#929292] hover:bg-white/[0.06] hover:text-[#F5F3EF]'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  {option.icon && <span className="shrink-0">{option.icon}</span>}
                  <div className="truncate">
                    <div className="truncate">{option.label}</div>
                    {option.sublabel && (
                      <div className="text-[9px] text-[#707070] truncate">{option.sublabel}</div>
                    )}
                  </div>
                </div>

                {isSelected && <Check className="w-3.5 h-3.5 text-[#B49A75] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

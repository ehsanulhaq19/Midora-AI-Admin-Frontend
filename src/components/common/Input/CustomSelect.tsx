"use client";

import React from "react";
import { ChevronDown } from "@/icons/chevron-down";

interface Option {
  value: string | number;
  label: string;
}

interface CustomSelectProps {
  options: Option[];
  className?: string;
  compact?: boolean;
  placeholder?: string;
  defaultValue?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  options,
  className = "",
  placeholder,
  defaultValue,
  onChange,
}) => {
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState<Option | null>(() => {
    if (defaultValue !== undefined) {
      const v = String(defaultValue);
      return options.find((o) => String(o.value) === v) ?? null;
    }
    return null;
  });

  const rootRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  function handleSelect(opt: Option) {
    setSelected(opt);
    setOpen(false);
    if (onChange) {
      // emulate native select event: create a synthetic event with target.value
      const ev = { target: { value: opt.value } } as unknown as React.ChangeEvent<HTMLSelectElement>;
      onChange(ev);
    }
  }

  return (
    <div ref={rootRef} className={`relative ${className}`}>
        <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((s) => !s)}
        className={`flex items-center justify-between w-full px-3 py-2 pr-12 rounded-lg border bg-white text-[var(--Color-Text-Text-Seconary,#1F1740)] text-[11.504px] font-['Poppins'] font-normal leading-[15.045px] tracking-[-0.418px] cursor-pointer`}
      >
        <span className="truncate text-center w-full">
          {selected ? selected.label : placeholder ?? options[0]?.label}
        </span>
        <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <ChevronDown className="w-[15px] h-[15px]" />
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          tabIndex={-1}
          className="absolute left-0 right-0 mt-2 rounded-lg bg-white border shadow-lg overflow-hidden z-50"
        >
          {options.map((opt) => {
            const isSel = selected ? String(selected.value) === String(opt.value) : false;
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSel}
                onClick={() => handleSelect(opt)}
                className={`w-full text-center px-4 py-2 cursor-pointer ${isSel ? 'bg-[#81878d] text-white' : 'text-[var(--Color-Text-Text-Seconary,#1F1740)]'}`}
              >
                {opt.label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

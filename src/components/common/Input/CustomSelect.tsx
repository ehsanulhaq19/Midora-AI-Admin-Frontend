"use client";

import { ChevronDown } from "@/icons/chevron-down";
import { useTheme } from "@/hooks/use-theme";
import React from "react";
import Select, { SingleValue, StylesConfig } from "react-select";
import CustomModal from "@/components/ui/CustomModal";
import CustomInput from "./CustomInput";

interface Option {
  value: string | number;
  label: string;
}

interface CustomSelectProps {
  options: Option[];
  className?: string;
  variant?: "primary" | "secondary";
  compact?: boolean;
  placeholder?: string;
  textStart?: boolean;
  defaultValue?: string | number;
  mode?: "select" | "date" | "dateRange";
  startDate?: string;
  endDate?: string;
  onSelect?: (start?: string, end?: string) => void;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  options,
  className = "",
  placeholder,
  textStart = false,
  variant = "primary",
  mode = "select",
  defaultValue,
  startDate,
  endDate,
  onSelect,
  onChange,
}) => {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  // placeholder now works
  const [selected, setSelected] = React.useState<Option | null>(() => {
    if (defaultValue !== undefined) {
      const v = String(defaultValue);
      return options.find((o) => String(o.value) === v) ?? null;
    }
    return null; // ← ONLY CHANGE
  });

  const [dateValue, setDateValue] = React.useState<string>(() => {
    if (defaultValue !== undefined) return String(defaultValue);
    return "";
  });

  // date range state
  const [modalOpen, setModalOpen] = React.useState(false);
  const [rangeStart, setRangeStart] = React.useState<string>(startDate ?? "");
  const [rangeEnd, setRangeEnd] = React.useState<string>(endDate ?? "");
  const [selectedRange, setSelectedRange] = React.useState<{
    start?: string;
    end?: string;
  }>(() => {
    if (startDate || endDate) return { start: startDate, end: endDate };
    return {};
  });

  const handleChange = (option: SingleValue<Option>) => {
    setSelected(option ?? null);

    if (onChange && option) {
      const ev = {
        target: { value: option?.value },
      } as unknown as React.ChangeEvent<HTMLSelectElement>;
      onChange(ev);
    }
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDateValue(e.target.value);
    if (onChange) onChange(e);
  };

  const confirmRange = () => {
    const s = rangeStart || undefined;
    const e = rangeEnd || undefined;

    setSelectedRange({ start: s, end: e });

    // pass a single object { startDate, endDate }
    if (onSelect) onSelect({ startDate: s, endDate: e });

    // also call onChange for compatibility
    if (onChange) {
      const ev = {
        target: { value: `${s ?? ""}|${e ?? ""}` },
      } as unknown as React.ChangeEvent<HTMLInputElement>;
      onChange(ev);
    }
  };

  const customStyles: StylesConfig<Option> = {
    control: (provided, state) => ({
      ...provided,
      padding: variant === "secondary" ? "12px" : "8px",
      minHeight: variant === "secondary" ? "40px" : "auto",
      borderRadius: variant === "secondary" ? "12px" : "6.687px",
      border:
        variant === "secondary"
          ? "1px solid var(--tokens-color-border-border-inactive)"
          : isDark
            ? "1px solid var(--Color-Surface-Surface-Neutral, #212121)"
            : "1px solid #d1d5db",
      background: isDark
        ? "var(--Color-Surface-Surface-Primary, #181818)"
        : "#fff",
      fontFamily: "Poppins",
      fontWeight: variant === "secondary" ? 400 : 400,
      fontSize: variant === "secondary" ? "16px" : "11.504px",
      lineHeight: variant === "secondary" ? "140%" : "15.045px",
      textAlign: textStart ? "left" : "center",
      cursor: "pointer",
      boxShadow: state.isFocused ? "0 0 0 2px rgba(0,0,0,0.05)" : "none",
    }),
    singleValue: (provided) => ({
      ...provided,
      color: isDark
        ? "#FFF"
        : variant === "secondary"
          ? "var(--Color-Text-Text-Inactive-2, rgba(41, 50, 65, 0.50))"
          : "var(--Color-Text-Text-Secondary,#1F1740)",
      textAlign: textStart ? "left" : "center",
      width: "100%",
      fontFamily: "Poppins",
      fontWeight: variant === "secondary" ? 400 : 400,
      fontSize: variant === "secondary" ? "16px" : "11.504px",
      lineHeight: variant === "secondary" ? "140%" : "15.045px",
    }),
    menu: (provided) => ({
      ...provided,
      borderRadius: "0.5rem",
      overflow: "hidden",
      marginTop: "0.5rem",
      zIndex: 50,
      background: isDark
        ? "var(--Color-Surface-Surface-Primary, #181818)"
        : "#fff",
    }),
    option: (provided, state) => ({
      ...provided,
      textAlign: textStart ? "left" : "center",
      cursor: "pointer",
      backgroundColor: isDark
        ? "var(--Color-Surface-Surface-Primary, #181818)"
        : "#f3f4f6",
      color: isDark ? "#fff" : "var(--Color-Text-Text-Secondary,#1F1740)",
      "&:active": {
        backgroundColor: isDark
          ? "var(--Color-Surface-Surface-Primary, #181818)"
          : "#f3f4f6",
      },
    }),
    indicatorSeparator: () => ({ display: "none" }),
    dropdownIndicator: (provided) => ({
      ...provided,
      color: isDark ? "#fff" : "#000",
      padding: "0 0.2rem",
      marginLeft: "12px",
    }),
  };

  const controlStyle: React.CSSProperties = {
    padding: variant === "secondary" ? "12px" : "8px",
    minHeight: variant === "secondary" ? "40px" : undefined,
    borderRadius: variant === "secondary" ? 12 : 6.687,
    border:
      variant === "secondary"
        ? "1px solid var(--tokens-color-border-border-inactive)"
        : isDark
          ? "1px solid var(--Color-Surface-Surface-Neutral, #212121)"
          : "1px solid #d1d5db",
    fontFamily: "Poppins",
    fontWeight: variant === "secondary" ? 400 : 400,
    fontSize: variant === "secondary" ? "16px" : "11.504px",
    lineHeight: variant === "secondary" ? "140%" : "15.045px",
    textAlign: textStart ? "left" : "center",
    cursor: "pointer",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    background: isDark
      ? "var(--Color-Surface-Surface-Primary, #181818)"
      : "#fff",
    color: isDark ? "#fff" : "#1F1740",
  };

  const textColor = isDark
    ? "#FFF"
    : variant === "secondary"
      ? "var(--Color-Text-Text-Inactive-2, rgba(41, 50, 65, 0.50))"
      : "var(--Color-Text-Text-Secondary,#1F1740)";

  // render
  if (mode === "date") {
    return (
      <div
        className={className}
        style={{
          ...controlStyle,
          maxWidth: "170px",
          paddingLeft: "12px",
          paddingRight: "12px",
        }}
      >
        <input
          type="date"
          value={dateValue}
          onChange={handleDateChange}
          placeholder={placeholder}
          style={{
            border: "none",
            background: "transparent",
            outline: "none",
            textAlign: "left",
            color: textColor,
            fontFamily: "Poppins",
            fontWeight: variant === "secondary" ? 400 : 400,
            fontSize: variant === "secondary" ? "16px" : "11.504px",
            lineHeight: variant === "secondary" ? "140%" : "15.045px",
            flex: 1,
          }}
        />
      </div>
    );
  }

  if (mode === "dateRange") {
    // force secondary styling for dateRange
    const rangeControlStyle = {
      ...controlStyle,
      maxWidth: "300px",
      padding: "12px",
      borderRadius: 12,
    } as React.CSSProperties;

    const label =
      selectedRange.start || selectedRange.end
        ? `${selectedRange.start ?? ""} — ${selectedRange.end ?? ""}`
        : (placeholder ?? "Select date range");

    return (
      <>
        {/* Range selector trigger */}
        <div
          className={`${className} flex items-center gap-2 cursor-pointer`}
          style={rangeControlStyle}
          onClick={() => setModalOpen(true)}
        >
          <div
            style={{
              flex: 1,
              color: textColor,
              textAlign: "left",
              fontFamily: "Poppins",
            }}
          >
            {label}
          </div>
          <ChevronDown />
        </div>

        {/* Modal */}
        {modalOpen && (
          <CustomModal
            title={placeholder ?? "Select Date Range"}
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            onConfirm={() => {
              confirmRange();
              setModalOpen(false);
            }}
            confirmLabel="Apply"
            cancelLabel="Cancel"
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                {/* Start Date */}
                <div className="flex-1">
                  <label className="block text-sm mb-2">Start</label>
                  <CustomInput
                    type="date"
                    useDatePicker
                    placeholder="Start Date"
                    value={rangeStart}
                    onChange={(e) => setRangeStart(e.target.value)}
                    fullWidth
                  />
                </div>

                {/* End Date */}
                <div className="flex-1">
                  <label className="block text-sm mb-2">End</label>
                  <CustomInput
                    type="date"
                    useDatePicker
                    placeholder="End Date"
                    value={rangeEnd}
                    onChange={(e) => setRangeEnd(e.target.value)}
                    fullWidth
                  />
                </div>
              </div>

              {/* Reset Button */}
              <div className="flex justify-end mt-2">
                <button
                  type="button"
                  className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600"
                  onClick={() => {
                    setRangeStart("");
                    setRangeEnd("");
                  }}
                >
                  Reset
                </button>
              </div>
            </div>
          </CustomModal>
        )}
      </>
    );
  }

  return (
    <Select
      className={className}
      options={options}
      value={selected}
      onChange={handleChange}
      placeholder={placeholder}
      styles={customStyles}
      isSearchable={false}
    />
  );
};

"use client";

import React from "react";
import Select, { SingleValue, StylesConfig } from "react-select";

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
  defaultValue?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  options,
  className = "",
  placeholder,
  variant = "primary",
  defaultValue,
  onChange,
}) => {
  const [selected, setSelected] = React.useState<Option | null>(() => {
    if (defaultValue !== undefined) {
      const v = String(defaultValue);
      return options.find((o) => String(o.value) === v) ?? null;
    }
    return options[0] ?? null; // auto-select first
  });

  const handleChange = (option: SingleValue<Option>) => {
    setSelected(option ?? null);

    if (onChange && option) {
      const ev = {
        target: { value: option.value },
      } as unknown as React.ChangeEvent<HTMLSelectElement>;
      onChange(ev);
    }
  };

  const customStyles: StylesConfig<Option> = {
    control: (provided, state) => ({
      ...provided,
      padding: variant === "secondary" ? "12px" : "8px",
      minHeight: variant === "secondary" ? "40px" : "auto",
      borderRadius: "6.687px",
      borderColor: "#d1d5db",
      fontFamily: "Poppins",
      fontWeight: variant === "secondary" ? 400 : 400,
      fontSize: variant === "secondary" ? "16px" : "11.504px",
      lineHeight: variant === "secondary" ? "140%" : "15.045px",
      textAlign: "center",
      cursor: "pointer",
      boxShadow: state.isFocused ? "0 0 0 2px rgba(0,0,0,0.05)" : "none",
    }),
    singleValue: (provided) => ({
      ...provided,
      color:
        variant === "secondary"
          ? "var(--Color-Text-Text-Inactive-2, rgba(41, 50, 65, 0.50))"
          : "var(--Color-Text-Text-Seconary,#1F1740)",
      textAlign: "center",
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
    }),
    option: (provided, state) => ({
      ...provided,
      textAlign: "center",
      cursor: "pointer",
      backgroundColor: "#f3f4f6",
      color: "var(--Color-Text-Text-Seconary,#1F1740)",
    }),
    indicatorSeparator: () => ({ display: "none" }),
    dropdownIndicator: (provided) => ({
      ...provided,
      color: "#000",
      padding: "0 0.2rem",
      marginLeft: "12px", // gap between label and chevron
    }),
  };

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

import React, { useState, useEffect } from "react";
import { DayPicker, getDefaultClassNames } from "react-day-picker";
import "react-day-picker/dist/style.css";

export interface CustomInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  fullWidth?: boolean;
  error?: string | boolean;
  withIcon?: boolean;
  icon?: React.ReactNode;
  onIconClick?: () => void;
  useDatePicker?: boolean;
  /** Controlled value */
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const CustomInput: React.FC<CustomInputProps> = ({
  fullWidth = true,
  className = "",
  error,
  withIcon = false,
  icon,
  onIconClick,
  type,
  useDatePicker,
  value,
  onChange,
  placeholder,
  ...props
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const defaultClassNames = getDefaultClassNames();

  const isDateInput = type === "date" || useDatePicker;

  // Convert string value (YYYY-MM-DD) to Date for DayPicker
  const selectedDate = value ? new Date(value) : undefined;

  const handleSelect = (date?: Date) => {
    setShowPicker(false);
    if (!date) return;

    const formatted = date.toISOString().split("T")[0]; // "YYYY-MM-DD"
    if (onChange) {
      onChange({
        target: { value: formatted },
      } as React.ChangeEvent<HTMLInputElement>);
    }
  };

  return (
    <div className={`relative ${fullWidth ? "w-full" : "w-[360px]"}`}>
      {isDateInput ? (
        <>
          <input
            readOnly
            value={value || ""}
            placeholder={placeholder}
            className={`
              flex
              w-full
              dark:bg-[color:var(--tokens-color-surface-surface-neutral)]
              [font-family:'Poppins',Helvetica]
              px-[24px] py-[12px]
              ${withIcon ? "pr-[50px]" : ""} 
              items-center
              rounded-[12px]
              border
              dark:border-[color:var(--tokens-color-border-border-inactive)]
              ${error ? "border-red-500 border-[1.5px]" : ""}
              text-base
              font-normal
              dark:placeholder-[color:var(--tokens-color-text-text-neutral)]
              leading-[140%]
              text-black
              ${className}
              focus:outline-none
              cursor-pointer
            `}
            onClick={() => setShowPicker(true)}
            {...props}
          />

          {withIcon && icon && (
            <button
              type="button"
              onClick={onIconClick}
              className="absolute right-[16px] top-1/2 -translate-y-1/2 flex items-center justify-center"
            >
              {icon}
            </button>
          )}

          {showPicker && (
            <div className="absolute z-[999] mt-1 max-h-[250px] overflow-y-auto scrollbar-none">
              <DayPicker
                mode="single"
                selected={selectedDate}
                captionLayout="dropdown"
                onSelect={handleSelect}
                classNames={{
                  today: `border-purple-500`,
                  selected: `bg-purple-500 border-purple-500 text-white`,
                  root: `${defaultClassNames.root} shadow-lg p-5`,
                  chevron: `${defaultClassNames.chevron} fill-purple-500`,
                }}
                className="rounded-lg border p-2 bg-white dark:bg-black shadow-md w-full sm:w-auto text-sm"
              />
            </div>
          )}
        </>
      ) : (
        <input
          {...props}
          value={value}
          className={`
            flex
            w-full
            dark:bg-[color:var(--tokens-color-surface-surface-neutral)]
            [font-family:'Poppins',Helvetica]
            px-[24px] py-[12px]
            ${withIcon ? "pr-[50px]" : ""} 
            items-center
            rounded-[12px]
            border
            dark:border-[color:var(--tokens-color-border-border-inactive)]
            ${error ? "border-red-500 border-[1.5px]" : ""}
            text-base
            font-normal
            dark:placeholder-[color:var(--tokens-color-text-text-neutral)]
            leading-[140%]
            text-black
            ${className}
            focus:outline-none
          `}
        />
      )}

      {typeof error === "string" && (
        <p className="mt-2 text-[12px] [font-family:'Poppins',Helvetica] leading-[14px] text-red-500 font-normal">
          {error}
        </p>
      )}
    </div>
  );
};

export default CustomInput;

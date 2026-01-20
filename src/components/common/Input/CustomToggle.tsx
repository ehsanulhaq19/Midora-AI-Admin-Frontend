import React from "react";

export interface CustomToggleProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
}

const CustomToggle: React.FC<CustomToggleProps> = ({
  checked = false,
  onChange,
  fullWidth = false,
  disabled = false,
  className = "",
}) => {
  return (
    <div
      onClick={() => !disabled && onChange?.(!checked)}
      className={`
        flex
        ${fullWidth ? "w-full" : "w-[44px]"}
        h-[24px]
        p-[2px]
        items-center
        justify-${checked ? "end" : "start"}
        rounded-[123px]
        cursor-pointer
        transition-all
        duration-200
        ${checked
          ? "bg-[var(--Color-Brand-Primary,#6B4392)]"
          : "bg-[var(--Color-Icon-Surface-Icon-2,rgba(31,23,64,0.9))]"}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `}
    >
      <div
        className="
          w-[20px]
          h-[20px]
          rounded-full
          bg-white
          shadow
          transition-all
          duration-200
        "
      />
    </div>
  );
};

export default CustomToggle;

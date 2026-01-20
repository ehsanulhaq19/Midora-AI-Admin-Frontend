import React from "react";

export interface CustomInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  fullWidth?: boolean;
  error?: string | boolean;
  withIcon?: boolean;
  icon?: React.ReactNode;
  /** Optional onClick for the icon */
  onIconClick?: () => void;
}

const CustomInput: React.FC<CustomInputProps> = ({
  fullWidth = true,
  className = "",
  error,
  withIcon = false,
  icon,
  onIconClick,
  ...props
}) => {
  return (
    <div className={`relative ${fullWidth ? "w-full" : "w-[360px]"}`}>
      <input
        {...props}
        className={`
          flex
          w-full
          [font-family:'Poppins',Helvetica]
          px-[24px] py-[12px]
          ${withIcon ? "pr-[50px]" : ""} 
          items-center
          rounded-[12px]
          border
          ${error ? "border-red-500 border-[1.5px]" : ""}
          text-base
          font-normal
          leading-[140%]
          text-black
          ${className}
          focus:outline-none
        `}
      />

      {/* Icon on the right */}
      {withIcon && icon && (
        <button
          type="button"
          onClick={onIconClick}
          className="absolute right-[16px] top-1/2 -translate-y-1/2 flex items-center justify-center"
        >
          {icon}
        </button>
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

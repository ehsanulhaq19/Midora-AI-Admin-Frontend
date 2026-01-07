import React from "react";

export interface CustomInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  fullWidth?: boolean;
  /** Error message to display. If truthy, input border becomes red. */
  error?: string | boolean;
}

const CustomInput: React.FC<CustomInputProps> = ({
  fullWidth = true,
  className = "",
  error,
  ...props
}) => {
  return (
    <div className={`${fullWidth ? "w-full" : "w-[360px]"}`}>
      <input
        {...props}
        className={`
          flex
          w-full
          [font-family:'Poppins',Helvetica]
          px-[24px] py-[12px]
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

      {typeof error === "string" && (
        <p className="mt-2 text-[12px] [font-family:'Poppins',Helvetica] leading-[14px] text-red-500 font-normal">
          {error}
        </p>
      )}
    </div>
  );
};

export default CustomInput;

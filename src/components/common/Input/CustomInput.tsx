import React from "react";

export interface CustomInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  fullWidth?: boolean;
}

const CustomInput: React.FC<CustomInputProps> = ({
  fullWidth = true,
  className = "",
  ...props
}) => {
  return (
    <input
      {...props}
      className={`
    flex
    ${fullWidth ? "w-full" : "w-[360px]"}
    [font-family:'Poppins',Helvetica]
    px-[24px] py-[12px]
    items-center
    rounded-[12px]
    border
    text-base
    font-normal
    leading-[140%]
    text-black
    ${className}
    focus:outline-none
  `}
    />
  );
};

export default CustomInput;

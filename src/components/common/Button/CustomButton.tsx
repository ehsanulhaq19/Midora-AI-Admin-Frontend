import React from "react";

interface CustomButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isLoading?: boolean;
  variant?: "primary" | "secondary" | "outline";
  fullWidth?: boolean;
  isAnchorTag?: boolean; // new prop
}

const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  variant = "primary",
  fullWidth = false,
  isAnchorTag = false,
  isLoading = false,
  className = "",
  ...props
}) => {
  if (isAnchorTag) {
    return (
      <span
        className={`
          text-[#A1A1A1]
          text-center
          font-[SF Pro]
          text-[14px]
          font-[510]
          leading-normal
          ${isLoading ? "opacity-50 cursor-not-allowed" : ""}
          ${className}
        `}
        {...props}
      >
        {children}
      </span>
    );
  }

  return (
    <button
      className={`
        flex
        ${fullWidth ? "w-full" : "w-[360px]"}
        px-[74px]
        py-[18px]
        justify-center
        items-center
        gap-[10px]
        rounded-[12px]
        bg-surface-button-active
        text-[#FFFEFE]
        font-SF-Pro
        text-base
        font-normal
        leading-normal
        tracking-[-0.03em]
        transition-all
        duration-200
        hover:opacity-90
        active:scale-[0.98]
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default CustomButton;

import React from "react";

interface CustomButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isLoading?: boolean;
  variant?: "primary" | "secondary" | "third";
  fullWidth?: boolean;
  isAnchorTag?: boolean; // new prop
}

const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  variant = "primary",
  fullWidth = true,
  isAnchorTag = false,
  isLoading = false,
  className = "",
  ...props
}) => {
  // Variant styles
  let variantClasses = "";
  switch (variant) {
    case "secondary":
      variantClasses =
        "bg-[#6B4392] dark:bg-[color:var(--Color-Icon-Surface-Icon-Accent)] text-[#FFFEFE] dark:text-[color:var(--Color-Surface-Surface-Primary)] px-[36px] py-[18px] text-[16px] font-['SF Pro'] font-normal leading-normal tracking-[-0.48px]";
      break;
    case "third":
      variantClasses =
        "bg-[var(--Color-Surface-Surface-Button-Inactive)] text-[var(--Color-Text-Text-Brand,#6B4392)] dark:text-[var(--Color-Text-Text-Neutral)] px-[36px] py-[18px] text-[16px] font-['SF Pro'] font-normal leading-normal tracking-[-0.48px]";
      break;
    case "primary":
    default:
      variantClasses =
        "bg-surface-button-active dark:bg-[var(--Color-Icon-Surface-Icon-Accent)] text-[var(--tokens-color-surface-surface-primary)] px-[74px] py-[18px] text-base font-SF-Pro font-normal leading-normal tracking-[-0.03em]";
      break;
  }

  if (isAnchorTag) {
    return (
      <span
        className={`
          text-[#A1A1A1]
          dark:text-[var(--tokens-color-text-text-neutral)]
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
        justify-center
        items-center
        gap-[10px]
        rounded-[12px]
        transition-all
        duration-200
        hover:opacity-90
        active:scale-[0.98]
        disabled:opacity-50
        whitespace-nowrap
        disabled:cursor-not-allowed
        ${variantClasses}
        ${isLoading ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default CustomButton;

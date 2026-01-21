import React from "react";

type Props = React.SVGProps<SVGSVGElement> & {
  size?: number;
  color?: string;
};

export default function ArrowUpIcon({
  size = 24,
  className = "flex-shrink-0",
  color,
  ...props
}: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      preserveAspectRatio="xMidYMid meet"
      {...props}
    >
      <path
        d="M5.82812 10.8008L11.9996 4.80078M11.9996 4.80078L18.171 10.8008M11.9996 4.80078V19.2008"
        stroke={color ?? "#6B4392"} // default stroke fallback
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

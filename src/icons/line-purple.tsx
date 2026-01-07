import React from "react";

const LinePurple: React.FC<React.SVGProps<SVGSVGElement>> = ({
  width = 20.06,
  height = 29,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox="0 0 2 6"
    fill="none"
    {...props}
  >
    <path
      d="M0.627109 -7.10547L0.627109 12.9543"
      stroke="var(--Color-Icon-Surface-Icon-Inactive-brand, #6B4392)"
      strokeWidth={1.254}
    />
  </svg>
);

export default LinePurple;

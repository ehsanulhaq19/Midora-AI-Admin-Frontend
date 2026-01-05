import React from "react";

const LineBlue: React.FC<React.SVGProps<SVGSVGElement>> = ({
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
      stroke="#1F1740"
      stroke-opacity="0.9"
      stroke-width="1.25374"
    />
  </svg>
);

export default LineBlue;

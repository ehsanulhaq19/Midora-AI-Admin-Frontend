import React from "react";

const BulletCirclePurple: React.FC<React.SVGProps<SVGSVGElement>> = ({
  width = 5.015,
  height = 5.015,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox="0 0 6 6"
    fill="none"
    {...props}
  >
    <g>
      <circle cx="2.50748" cy="2.50748" r="2.50748" fill="#6B4392" />
    </g>
  </svg>
);

export default BulletCirclePurple;

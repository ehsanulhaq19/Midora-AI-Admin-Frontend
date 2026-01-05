import React from "react";

const BulletCircleYellow: React.FC<React.SVGProps<SVGSVGElement>> = ({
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
    <g clip-path="url(#clip0_804_9945)">
      <circle
        cx="2.50748"
        cy="2.50748"
        r="2.50748"
        fill="#FF6C50"
        fill-opacity="0.3"
      />
    </g>
  </svg>
);

export default BulletCircleYellow;

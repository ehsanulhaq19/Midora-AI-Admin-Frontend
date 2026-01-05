import React from "react";

const InfoLineSuccess: React.FC<React.SVGProps<SVGSVGElement>> = ({
  width = 84,
  height = 28,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox="0 0 88 32"
    fill="none"
    {...props}
  >
    <path
      d="M2 28.564C4.24947 30.0658 9.77844 31.6803 13.8985 26.1235C19.0486 19.1774 22.6004 22.0873 25.5307 22.275C28.4609 22.4627 36.8964 26.8744 48.1734 17.3001C59.4503 7.72579 66.9928 11.2465 71.704 13.2639C78.7188 16.2676 85.4672 11.2927 86 2"
      stroke="var(--Color-Border-Border-Warning, #F40)"
      strokeWidth={4}
      strokeLinecap="round"
    />
  </svg>
);

export default InfoLineSuccess;

import React from "react";

type Props = React.SVGProps<SVGSVGElement> & { size?: number };

export default function CopyIcon({ size = 24, className = "", ...props }: Props) {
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
        d="M18.0004 9.60039L20.4004 9.60039C21.0631 9.60039 21.6004 10.1376 21.6004 10.8004L21.6004 19.6004C21.6004 20.705 20.705 21.6004 19.6004 21.6004L10.8004 21.6004C10.1377 21.6004 9.60039 21.0631 9.60039 20.4004L9.60039 18.0004M12.0004 2.40039L4.80039 2.40039C3.47491 2.40039 2.40039 3.47491 2.40039 4.80039L2.40039 12.0004C2.40039 13.3259 3.47491 14.4004 4.80039 14.4004L12.0004 14.4004C13.3259 14.4004 14.4004 13.3259 14.4004 12.0004L14.4004 4.80039C14.4004 3.47491 13.3259 2.40039 12.0004 2.40039Z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

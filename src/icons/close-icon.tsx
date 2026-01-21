import React from "react";

type Props = React.SVGProps<SVGSVGElement> & { size?: number; color?: string };

export default function CloseIcon({
  size = 36,
  className = "",
  color,
  ...props
}: Props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      preserveAspectRatio="xMidYMid meet"
      {...props}
    >
      <path
        d="M9.6 28.5L7.5 26.4L15.9 18L7.5 9.6L9.6 7.5L18 15.9L26.4 7.5L28.5 9.6L20.1 18L28.5 26.4L26.4 28.5L18 20.1L9.6 28.5Z"
        fill={color ?? "#293241"} // use default if color prop is undefined
        fillOpacity="0.8"
      />
    </svg>
  );
}

import React from 'react'

interface BackButtonIconProps {
  className?: string
  color?: string
}

export const BackButtonIcon: React.FC<BackButtonIconProps> = ({
  className = 'w-[10px] h-[8.75px] flex-shrink-0',
  color = '#000'
}) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    width="10"
    height="8.75"
    viewBox="0 0 12 11"
    fill="none"
  >
    <path
      d="M5.16667 9.75L1 5.375M1 5.375L5.16667 1M1 5.375H11"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export default BackButtonIcon

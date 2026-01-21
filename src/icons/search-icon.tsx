const SearchIcon: React.FC<React.SVGProps<SVGSVGElement>> = ({
  width = 18,
  height = 18,
  className,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    viewBox="0 0 18 18"
    fill="none"
    className={className} // <--- important
    {...props}
  >
    <path
      d="M12.6953 12.7792L15.3002 15.2992M8.5502 5.39922C10.0414 5.39922 11.2502 6.60805 11.2502 8.09922M14.4602 8.57922C14.4602 11.8267 11.8276 14.4592 8.5802 14.4592C5.33276 14.4592 2.7002 11.8267 2.7002 8.57922C2.7002 5.33178 5.33276 2.69922 8.5802 2.69922C11.8276 2.69922 14.4602 5.33178 14.4602 8.57922Z"
      stroke="currentColor"  // <--- changed from #1F1740
      strokeOpacity={0.9}
      strokeWidth={1.5}
      strokeLinecap="round"
    />
  </svg>
);

export default SearchIcon;

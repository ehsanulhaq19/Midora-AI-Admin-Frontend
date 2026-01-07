import React from 'react';

const AdminIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path
      d="M16.0253 20.5713L16.0256 17.3576C16.0258 15.5824 14.5867 14.1432 12.8115 14.1432H5.61432C3.83939 14.1432 2.40046 15.582 2.40026 17.3569L2.3999 20.5713M21.5996 20.5715L21.5999 17.3577C21.6001 15.5825 20.161 14.1434 18.3858 14.1434M15.4062 4.06109C16.1955 4.64673 16.7071 5.58559 16.7071 6.64392C16.7071 7.70225 16.1955 8.6411 15.4062 9.22674M12.4937 6.64374C12.4937 8.41882 11.0547 9.8578 9.27964 9.8578C7.50457 9.8578 6.06559 8.41882 6.06559 6.64374C6.06559 4.86867 7.50457 3.42969 9.27964 3.42969C11.0547 3.42969 12.4937 4.86867 12.4937 6.64374Z"
      stroke="currentColor"
      strokeOpacity="0.9"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default AdminIcon;
import React from 'react';

const ModelConfigurationIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path
      d="M5.9999 21.6005C4.01168 21.6005 2.3999 19.9887 2.3999 18.0005V6.00039C2.3999 4.01217 4.01168 2.40039 5.9999 2.40039H17.9999C19.9881 2.40039 21.5999 4.01217 21.5999 6.00039L21.5999 18.0005C21.5999 19.9887 19.9881 21.6005 17.9999 21.6005H5.9999Z"
      stroke="currentColor"
      strokeOpacity="0.9"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M7.1999 13.6004L12.7999 6.00039V11.2004H16.7999L11.1999 18.0004V13.6004H7.1999Z"
      stroke="currentColor"
      strokeOpacity="0.9"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export default ModelConfigurationIcon;
import React from "react";

const DocumentIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => {
  const { style, ...rest } = props;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      role="img"
      aria-label={props["aria-label"] ?? "Document icon"}
      style={{
        width: "24px",
        height: "24px",
        flexShrink: 0,
        aspectRatio: "1 / 1",
        ...style,
      }}
      {...rest}
    >
      <path
        d="M8.39959 7.20039H15.5996M8.39959 10.8004H15.5996M8.39959 14.4004H11.9996M6.59931 2.40039H17.3995C18.725 2.40039 19.7996 3.47493 19.7995 4.80044L19.7993 19.2004C19.7992 20.5259 18.7247 21.6004 17.3993 21.6004L6.59921 21.6003C5.27372 21.6003 4.19921 20.5258 4.19922 19.2003L4.19931 4.80038C4.19932 3.4749 5.27383 2.40039 6.59931 2.40039Z"
        stroke={props.stroke ?? "#293241"}
        strokeOpacity={props.strokeOpacity ?? 0.8}
        strokeWidth={props.strokeWidth ?? 2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default DocumentIcon;

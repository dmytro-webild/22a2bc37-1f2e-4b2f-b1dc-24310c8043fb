import React from 'react';

interface SvgTextLogoProps {
  text: string;
  className?: string;
  [key: string]: any;
}

const SvgTextLogo: React.FC<SvgTextLogoProps> = ({ text, className = '', ...props }) => {
  const charWidth = 60;
  const totalWidth = text.length * charWidth;
  const viewBoxHeight = 120;

  return (
    <svg
      viewBox={`0 0 ${totalWidth} ${viewBoxHeight}`}
      width={totalWidth}
      height={viewBoxHeight}
      className={`text-logo ${className}`}
      {...props}
    >
      {text.split('').map((char, index) => (
        <text
          key={index}
          x={index * charWidth + charWidth / 2}
          y={viewBoxHeight / 2}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="80"
          fontWeight="bold"
          fill="currentColor"
        >
          {char}
        </text>
      ))}
    </svg>
  );
};

export default SvgTextLogo;

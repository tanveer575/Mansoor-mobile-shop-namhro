
import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  showTagline?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "", variant = 'dark', showTagline = false }) => {
  const primaryColor = "#3d71ff";
  const textColor = variant === 'dark' ? "#111827" : "#ffffff";
  const subTextColor = variant === 'dark' ? "#4b5563" : "#d1d5db";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Professional Icon */}
      <div className="relative flex-shrink-0">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10 md:w-12 md:h-12"
        >
          {/* Main blue rounded background */}
          <rect width="48" height="48" rx="14" fill={primaryColor} />
          
          {/* Smartphone Outline */}
          <rect x="14" y="10" width="20" height="28" rx="3" stroke="white" strokeWidth="2.5" />
          
          {/* Smartphone Screen Details */}
          <line x1="21" y1="14" x2="27" y2="14" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="24" cy="34" r="1.5" fill="white" />
          
          {/* Minimalist Wrench inside screen */}
          <path
            d="M27.5 19.5L24 23M24 23L20.5 26.5M24 23L27.5 26.5M24 23L20.5 19.5"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
          />
          
          {/* Stylized gear/dot element */}
          <circle cx="34" cy="34" r="5" fill="white" fillOpacity="0.2" />
        </svg>
      </div>

      {/* Text Branding */}
      <div className="flex flex-col">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl md:text-3xl font-black tracking-tighter" style={{ color: textColor }}>
            MMRSM
          </span>
          <span className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: primaryColor }}>
            Manahro
          </span>
        </div>
        {(showTagline) && (
          <span className="text-[10px] md:text-xs font-medium tracking-wide uppercase opacity-70" style={{ color: subTextColor }}>
            Mansoor Mobile Repairing Shop
          </span>
        )}
      </div>
    </div>
  );
};

export default Logo;

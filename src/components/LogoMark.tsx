import React from 'react';
import { LOGO_CONFIG } from '../config/practice';

interface LogoMarkProps {
  sizeClass?: string;
}

export const LogoMark: React.FC<LogoMarkProps> = ({
  sizeClass = 'w-14 h-14 sm:w-16 sm:h-16',
}) => {
  return (
    <div
      className={`${sizeClass} rounded-full bg-white border border-border/80 shadow-soft flex items-center justify-center overflow-hidden shrink-0 p-0.5`}
    >
      {LOGO_CONFIG.src ? (
        <img
          src={LOGO_CONFIG.src}
          alt={LOGO_CONFIG.alt}
          className="w-full h-full object-cover scale-105 rounded-full"
        />
      ) : (
        <span className="font-bold text-primary text-sm">{LOGO_CONFIG.monogram}</span>
      )}
    </div>
  );
};

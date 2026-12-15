import React from 'react';

export interface AureonLogoProps {
  variant?: 'primary' | 'emblem' | 'monogram' | 'horizontal';
  theme?: 'gold' | 'light' | 'dark' | 'silver';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showTagline?: boolean;
}

/**
 * AUREON MOTORS - Original Custom Automotive Brand Identity
 * 
 * Emblem Concept:
 * An aerodynamic apex silhouette combining a stylized automotive nose cone, 
 * sweeping aerodynamic wing foils, a central stabilization fin, and an abstracted letter 'A'.
 * Crafted with precise geometric symmetry and luxury automotive proportions.
 */
export const AureonEmblem: React.FC<{
  className?: string;
  theme?: 'gold' | 'light' | 'dark' | 'silver';
}> = ({ className = 'w-8 h-8', theme = 'gold' }) => {
  const getGradientIds = () => {
    return {
      wingGradient: `aureon-wing-${theme}`,
      coreGradient: `aureon-core-${theme}`
    };
  };

  const { wingGradient, coreGradient } = getGradientIds();

  const getColors = () => {
    switch (theme) {
      case 'dark':
        return {
          start: '#181818',
          mid: '#090909',
          accent: '#2c2c2c',
          stroke: '#111111'
        };
      case 'light':
        return {
          start: '#FFFFFF',
          mid: '#E5E5E5',
          accent: '#CCCCCC',
          stroke: '#F5F3EF'
        };
      case 'silver':
        return {
          start: '#E2E8F0',
          mid: '#94A3B8',
          accent: '#CBD5E1',
          stroke: '#E2E8F0'
        };
      case 'gold':
      default:
        return {
          start: '#DFD1B8',
          mid: '#B49A75',
          accent: '#8C7451',
          stroke: '#C5AD8B'
        };
    }
  };

  const colors = getColors();

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0 select-none`}
      aria-label="Aureon Motors Emblem"
    >
      <defs>
        <linearGradient id={wingGradient} x1="0" y1="20" x2="100" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={colors.start} />
          <stop offset="50%" stopColor={colors.mid} />
          <stop offset="100%" stopColor={colors.accent} />
        </linearGradient>
        <linearGradient id={coreGradient} x1="50" y1="10" x2="50" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="40%" stopColor={colors.mid} />
          <stop offset="100%" stopColor={colors.accent} />
        </linearGradient>
      </defs>

      {/* Outer Aerodynamic Wing Foils (Left & Right Swept Airflow Arcs) */}
      <path
        d="M 50 14 C 42 28, 18 42, 8 68 C 18 64, 34 52, 42 42 C 40 48, 38 66, 32 82 C 40 74, 46 62, 48 50 Z"
        fill={`url(#${wingGradient})`}
        opacity="0.95"
      />
      <path
        d="M 50 14 C 58 28, 82 42, 92 68 C 82 64, 66 52, 58 42 C 60 48, 62 66, 68 82 C 60 74, 54 62, 52 50 Z"
        fill={`url(#${wingGradient})`}
        opacity="0.95"
      />

      {/* Central Aerodynamic Nose Spine & Apex 'A' Monogram Core */}
      <path
        d="M 50 8 L 54 44 L 50 88 L 46 44 Z"
        fill={`url(#${coreGradient})`}
      />

      {/* Transverse Crossbar of Letter 'A' (Aero Bridge / Ground-Effect Venturi) */}
      <path
        d="M 34 60 L 66 60 L 62 63 L 38 63 Z"
        fill={colors.start}
        opacity="0.9"
      />

      {/* Geometric Diamond Apex Crown */}
      <polygon
        points="50,11 53,16 50,21 47,16"
        fill="#FFFFFF"
        opacity="0.8"
      />
    </svg>
  );
};

export const AureonLogo: React.FC<AureonLogoProps> = ({
  variant = 'primary',
  theme = 'gold',
  size = 'md',
  className = '',
  showTagline = true
}) => {
  const sizeMap = {
    sm: { emblem: 'w-6 h-6', title: 'text-base tracking-[0.2em]', tagline: 'text-[8px] tracking-[0.25em]' },
    md: { emblem: 'w-8 h-8', title: 'text-xl tracking-[0.24em]', tagline: 'text-[9px] tracking-[0.3em]' },
    lg: { emblem: 'w-11 h-11', title: 'text-2xl tracking-[0.26em]', tagline: 'text-[10px] tracking-[0.35em]' },
    xl: { emblem: 'w-16 h-16', title: 'text-4xl tracking-[0.3em]', tagline: 'text-xs tracking-[0.4em]' }
  };

  const currentSize = sizeMap[size];

  const textColor = theme === 'dark' ? 'text-[#090909]' : 'text-[#F5F3EF]';
  const accentColor = theme === 'gold' ? 'text-[#B49A75]' : theme === 'silver' ? 'text-[#C5C5C5]' : 'text-[#929292]';

  if (variant === 'emblem' || variant === 'monogram') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <AureonEmblem className={currentSize.emblem} theme={theme} />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <AureonEmblem className={currentSize.emblem} theme={theme} />
      
      <div className="flex flex-col justify-center">
        <span className={`font-brand font-bold uppercase leading-none ${currentSize.title} ${textColor}`}>
          Aureon <span className="font-light text-[#C5C5C5]">Motors</span>
        </span>
        {showTagline && (
          <span className={`font-mono uppercase mt-1 ${currentSize.tagline} ${accentColor}`}>
            Atelier Automobili
          </span>
        )}
      </div>
    </div>
  );
};

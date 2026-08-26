import React from 'react';

interface LogoProps {
  variant?: 'full' | 'horizontal' | 'icon' | 'badge';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  theme?: 'dark' | 'light' | 'auto';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  size = 'md',
  showTagline = false,
  theme = 'auto',
  className = '',
}) => {
  // Dimension mapping
  const sizeMap = {
    sm: { icon: 28, textScale: 'scale-75', height: 'h-8' },
    md: { icon: 38, textScale: 'scale-100', height: 'h-10' },
    lg: { icon: 52, textScale: 'scale-110', height: 'h-14' },
    xl: { icon: 74, textScale: 'scale-125', height: 'h-20' },
  };

  const currentSize = sizeMap[size];

  // SVG Emblem Mark (The iconic metallic Q with electric-blue slash)
  const Emblem = ({ sizePx }: { sizePx: number }) => (
    <svg
      width={sizePx}
      height={sizePx}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-300 group-hover:scale-105"
    >
      <defs>
        {/* Metallic Platinum Outer Gradient */}
        <linearGradient id="qMetallic" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="25%" stopColor="#D8DEE9" />
          <stop offset="50%" stopColor="#8892B0" />
          <stop offset="75%" stopColor="#CCD6F6" />
          <stop offset="100%" stopColor="#4A5568" />
        </linearGradient>

        {/* Inner Bevel Shadow */}
        <linearGradient id="qBevel" x1="100" y1="10" x2="100" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#1E293B" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.9" />
        </linearGradient>

        {/* Electric Cobalt Blue Slash Gradient */}
        <linearGradient id="blueBlade" x1="85" y1="70" x2="165" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="40%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>

        {/* Blue Glow Filter */}
        <filter id="bladeGlow" x="70" y="55" width="110" height="110" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* Subtle drop shadow */}
        <filter id="qShadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#000000" floodOpacity="0.45" />
        </filter>
      </defs>

      <g filter="url(#qShadow)">
        {/* Outer Silver Ring of Q */}
        <path
          d="M 100 20 
             C 144.18 20 180 55.82 180 100 
             C 180 144.18 144.18 180 100 180 
             C 55.82 180 20 144.18 20 100 
             C 20 55.82 55.82 20 100 20 Z 
             M 100 52 
             C 73.49 52 52 73.49 52 100 
             C 52 126.51 73.49 148 100 148 
             C 126.51 148 148 126.51 148 100 
             C 148 73.49 126.51 52 100 52 Z"
          fill="url(#qMetallic)"
          fillRule="evenodd"
        />

        {/* Inner Bevel Contour */}
        <path
          d="M 100 20 
             C 144.18 20 180 55.82 180 100 
             C 180 144.18 144.18 180 100 180 
             C 55.82 180 20 144.18 20 100 
             C 20 55.82 55.82 20 100 20 Z"
          fill="none"
          stroke="url(#qBevel)"
          strokeWidth="3"
        />

        {/* The Signature Electric-Blue Diagonal Slash */}
        <polygon
          points="88,72 142,72 184,152 130,152"
          fill="url(#blueBlade)"
          filter="url(#bladeGlow)"
        />

        {/* Highlights along the blade */}
        <line
          x1="90"
          y1="73"
          x2="140"
          y2="73"
          stroke="#E0F2FE"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1="140"
          y1="74"
          x2="183"
          y2="151"
          stroke="#93C5FD"
          strokeWidth="1.5"
          strokeOpacity="0.75"
        />
      </g>
    </svg>
  );

  if (variant === 'icon') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <Emblem sizePx={currentSize.icon} />
      </div>
    );
  }

  if (variant === 'full') {
    return (
      <div className={`flex flex-col items-center text-center group ${className}`}>
        <Emblem sizePx={currentSize.icon * 1.6} />
        
        {/* Brand Wordmark */}
        <div className="mt-3 flex items-baseline tracking-widest">
          <span className="text-2xl lg:text-3xl font-black bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 bg-clip-text text-transparent">
            Q
          </span>
          <span className="text-2xl lg:text-3xl font-black text-slate-900 ml-0.5 tracking-widest">
            IFFIE
          </span>
        </div>

        {/* Technologies Subtext with Rules */}
        <div className="mt-1 flex items-center gap-2 w-full max-w-[220px]">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-blue-500/60" />
          <span className="text-[10px] uppercase font-bold tracking-[0.28em] text-blue-600">
            Technologies
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-blue-500/60" />
        </div>

        {/* Tagline */}
        {showTagline && (
          <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-slate-500 font-medium">
            Innovate • Build • Elevate
          </p>
        )}
      </div>
    );
  }

  // Default Horizontal Navbar Logo
  return (
    <div className={`inline-flex items-center gap-3 select-none group cursor-pointer ${className}`}>
      <Emblem sizePx={currentSize.icon} />

      <div className="flex flex-col justify-center">
        <div className="flex items-baseline tracking-wider">
          <span className="text-lg lg:text-xl font-black bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
            Q
          </span>
          <span className="text-lg lg:text-xl font-black tracking-widest text-slate-900 ml-0.5">
            IFFIE
          </span>
        </div>
        
        <div className="flex items-center gap-1.5 -mt-0.5">
          <div className="w-2.5 h-[1.5px] bg-blue-600" />
          <span className="text-[8.5px] uppercase font-bold tracking-[0.24em] text-blue-600 leading-none">
            Technologies
          </span>
          <div className="w-2.5 h-[1.5px] bg-blue-600" />
        </div>
      </div>
    </div>
  );
};

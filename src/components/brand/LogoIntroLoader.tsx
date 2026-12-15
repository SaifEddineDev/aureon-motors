import React, { useState, useEffect } from 'react';

interface LogoIntroLoaderProps {
  onComplete?: () => void;
  forceShow?: boolean;
}

export const LogoIntroLoader: React.FC<LogoIntroLoaderProps> = ({ onComplete, forceShow = false }) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    // Check if shown in current session
    if (!forceShow) {
      const alreadyLoaded = sessionStorage.getItem('aureon_intro_shown');
      if (alreadyLoaded) {
        setVisible(false);
        onComplete?.();
        return;
      }
    }

    // Progress counter animation from 0% to 100%
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setFadingOut(true);
          setTimeout(() => {
            setVisible(false);
            try {
              sessionStorage.setItem('aureon_intro_shown', 'true');
            } catch {}
            onComplete?.();
          }, 600);
          return 100;
        }
        // Rapid deceleration curve
        const step = Math.max(1, Math.floor((105 - prev) * 0.12));
        return Math.min(prev + step, 100);
      });
    }, 40);

    return () => clearInterval(interval);
  }, [forceShow, onComplete]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#090909] flex flex-col items-center justify-center transition-all duration-700 ease-out select-none ${
        fadingOut ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100'
      }`}
    >
      {/* Background ambient radial aura */}
      <div className="absolute inset-0 bg-radial from-[#B49A75]/10 via-[#090909]/80 to-[#090909] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Animated Vector SVG Stroke-Drawing Emblem */}
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 mb-8">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="intro-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#DFD1B8" />
                <stop offset="50%" stopColor="#B49A75" />
                <stop offset="100%" stopColor="#8C7451" />
              </linearGradient>
            </defs>

            {/* Background faint outline */}
            <path
              d="M 50 14 C 42 28, 18 42, 8 68 C 18 64, 34 52, 42 42 C 40 48, 38 66, 32 82 C 40 74, 46 62, 48 50 Z"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1.5"
            />
            <path
              d="M 50 14 C 58 28, 82 42, 92 68 C 82 64, 66 52, 58 42 C 60 48, 62 66, 68 82 C 60 74, 54 62, 52 50 Z"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1.5"
            />

            {/* Animated left wing stroke */}
            <path
              d="M 50 14 C 42 28, 18 42, 8 68 C 18 64, 34 52, 42 42 C 40 48, 38 66, 32 82 C 40 74, 46 62, 48 50 Z"
              stroke="url(#intro-gold-grad)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="240"
              strokeDashoffset={240 - (progress / 100) * 240}
              className="transition-all duration-75"
              fill={progress > 75 ? 'url(#intro-gold-grad)' : 'none'}
              fillOpacity={progress > 75 ? (progress - 75) / 100 : 0}
            />

            {/* Animated right wing stroke */}
            <path
              d="M 50 14 C 58 28, 82 42, 92 68 C 82 64, 66 52, 58 42 C 60 48, 62 66, 68 82 C 60 74, 54 62, 52 50 Z"
              stroke="url(#intro-gold-grad)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="240"
              strokeDashoffset={240 - (progress / 100) * 240}
              className="transition-all duration-75"
              fill={progress > 75 ? 'url(#intro-gold-grad)' : 'none'}
              fillOpacity={progress > 75 ? (progress - 75) / 100 : 0}
            />

            {/* Central Spine */}
            <line
              x1="50"
              y1="8"
              x2="50"
              y2="88"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeDasharray="80"
              strokeDashoffset={80 - (progress / 100) * 80}
            />

            {/* Monogram A crossbar */}
            {progress > 50 && (
              <line
                x1="34"
                y1="60"
                x2="66"
                y2="60"
                stroke="#B49A75"
                strokeWidth="1.5"
                className="animate-pulse"
              />
            )}
          </svg>
        </div>

        {/* Wordmark Reveal */}
        <div
          className={`space-y-1 transition-all duration-700 transform ${
            progress > 30 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <h1 className="font-brand text-2xl sm:text-3xl font-bold tracking-[0.32em] text-[#F5F3EF] uppercase">
            Aureon <span className="text-[#B49A75] font-light">Motors</span>
          </h1>
          <div className="text-[10px] font-mono uppercase tracking-[0.35em] text-[#929292]">
            Atelier Automobili · Tunis &amp; Sousse
          </div>
        </div>

        {/* Minimal Progress Bar */}
        <div className="w-48 sm:w-56 mt-8 space-y-2">
          <div className="w-full h-[1px] bg-white/[0.08] relative overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 bg-[#B49A75] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-[#707070]">
            <span>INITIALIZING 3D ENGINE</span>
            <span className="tabular-nums text-[#B49A75]">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

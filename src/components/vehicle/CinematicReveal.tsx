import React, { useState, useEffect, useRef } from 'react';
import { Vehicle } from '../../types/vehicle';
import { Play, Sparkles, ChevronDown, Eye, Sliders, Box, Image as ImageIcon } from 'lucide-react';
import { useRouter } from '../../context/RouterContext';
import { Showroom3DCanvas, CleanVehicleTitle } from '../three/Showroom3DCanvas';

interface CinematicRevealProps {
  vehicle: Vehicle;
  initialMode?: '3d' | 'photo';
}

export const CinematicReveal: React.FC<CinematicRevealProps> = ({ vehicle, initialMode = '3d' }) => {
  const { openTestDriveModal } = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Display Mode: 3D Interactive Studio vs. Cinematic Photographic Reveal
  const [displayMode, setDisplayMode] = useState<'3d' | 'photo'>(initialMode);
  
  // Reveal state: 0 (completely veiled/shadow) to 1 (full studio illumination)
  const [revealProgress, setRevealProgress] = useState(0.85);
  const [activeLightingMode, setActiveLightingMode] = useState<'dramatic' | 'headlights' | 'full' | 'profile'>('full');
  const [isAutoCycling, setIsAutoCycling] = useState(false);

  // Auto-scroll progress tracking
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate progress through hero section
      if (rect.top <= 0 && rect.bottom >= 0) {
        const scrolled = Math.abs(rect.top);
        const total = rect.height - windowHeight;
        if (total > 0) {
          const ratio = Math.min(Math.max(scrolled / total, 0), 1);
          // Scale smoothly between 0.35 and 1
          setRevealProgress(0.4 + ratio * 0.6);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lighting mode adjustments
  const getImageForMode = () => {
    switch (activeLightingMode) {
      case 'profile':
        return vehicle.exteriorPerspectives.find(p => p.id === 'profile')?.image || vehicle.mainImage;
      case 'headlights':
      case 'dramatic':
      case 'full':
      default:
        return vehicle.heroRevealImage || vehicle.mainImage;
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] md:min-h-screen bg-[#090909] flex flex-col justify-between overflow-hidden pt-16 sm:pt-24 pb-8 sm:pb-12 select-none"
    >
      {/* Background radial ambiance */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
        style={{
          background: `radial-gradient(circle at 50% 45%, rgba(180, 154, 117, ${revealProgress * 0.16}) 0%, rgba(9, 9, 9, 0.95) 75%)`
        }}
      />

      {/* Main Vehicle Staging & Atmospheric Lighting Veil */}
      <div className="relative w-full max-w-7xl mx-auto px-3 sm:px-6 md:px-10 flex-1 flex flex-col items-center justify-center my-auto">
        {/* Top Editorial Super-Title & Mode Toggle */}
        <div className="w-full text-center mb-3 sm:mb-6 z-10 px-2">
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.25em] text-[#B49A75] mb-2 font-mono">
            <span>{vehicle.brand}</span>
            <span className="text-[#B49A75]/40" aria-hidden="true">·</span>
            <span>Atelier {vehicle.year}</span>
            <span className="text-[#B49A75]/40" aria-hidden="true">·</span>
            <span>{vehicle.category}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-light tracking-tight text-[#F5F3EF] uppercase leading-tight sm:leading-none">
            <CleanVehicleTitle brand="" model={vehicle.model} />
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-[#929292] font-light tracking-wide max-w-xl mx-auto mt-2 px-4 leading-relaxed">
            {vehicle.tagline}
          </p>

          {/* Mode Switcher: 3D Real-Time Atelier vs Photographic Reveal */}
          <div className="mt-4 sm:mt-5 inline-flex items-center p-1 bg-[#111111]/90 backdrop-blur-md border border-white/[0.1] rounded-full max-w-full">
            <button
              onClick={() => setDisplayMode('3d')}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-wider rounded-full transition-all cursor-pointer whitespace-nowrap ${
                displayMode === '3d'
                  ? 'bg-[#B49A75] text-[#090909] font-bold shadow-sm'
                  : 'text-[#929292] hover:text-[#F5F3EF]'
              }`}
            >
              <Box className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">3D Studio</span>
              <span className="hidden sm:inline">Interactive 3D Showroom</span>
            </button>
            <button
              onClick={() => setDisplayMode('photo')}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-wider rounded-full transition-all cursor-pointer whitespace-nowrap ${
                displayMode === 'photo'
                  ? 'bg-[#B49A75] text-[#090909] font-bold shadow-sm'
                  : 'text-[#929292] hover:text-[#F5F3EF]'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">Photography</span>
              <span className="hidden sm:inline">Cinematic Photography</span>
            </button>
          </div>
        </div>

        {/* Dynamic Vehicle Stage Canvas (3D or 2D Photographic Sequence) */}
        {displayMode === '3d' ? (
          <div className="w-full rounded-sm overflow-hidden border border-white/[0.08] shadow-2xl">
            <Showroom3DCanvas vehicle={vehicle} />
          </div>
        ) : (
          <div className="w-full flex flex-col items-center">
            <div className="relative w-full max-w-5xl aspect-[16/9] md:aspect-[21/9] flex items-center justify-center overflow-hidden rounded-sm">
              {/* Shadow Curtain Veil (Simulates car hidden under darkness / silk veil) */}
              <div 
                className="absolute inset-0 z-10 pointer-events-none transition-all duration-700"
                style={{
                  background: `radial-gradient(ellipse at 50% 60%, rgba(9,9,9,${1 - revealProgress * 0.9}) 0%, rgba(9,9,9,0.98) 85%)`,
                  backdropFilter: revealProgress < 0.6 ? `blur(${(1 - revealProgress) * 12}px)` : 'none'
                }}
              />

              {/* Dramatic Light Beams / Headlight Rays */}
              <div 
                className="absolute -top-20 left-1/4 right-1/4 h-72 z-10 pointer-events-none transition-opacity duration-1000 mix-blend-screen"
                style={{
                  opacity: revealProgress > 0.4 ? (revealProgress - 0.4) * 1.5 : 0,
                  background: 'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.22) 0%, rgba(180, 154, 117, 0.08) 45%, transparent 75%)'
                }}
              />

              {/* Actual Car Image */}
              <img
                src={getImageForMode()}
                alt={`${vehicle.brand} ${vehicle.model}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-all duration-700 ease-out transform"
                style={{
                  filter: `brightness(${0.35 + revealProgress * 0.75}) contrast(${1 + revealProgress * 0.15})`,
                  transform: `scale(${1.04 - revealProgress * 0.04})`
                }}
              />

              {/* Wet tarmac reflection sheen */}
              <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#090909] via-[#090909]/70 to-transparent pointer-events-none z-10" />

              {/* Interactive Lighting Switcher Pills */}
              <div className="absolute bottom-6 left-6 z-20 hidden sm:flex items-center gap-1.5 p-1 bg-black/70 backdrop-blur-md border border-white/[0.1] rounded-full text-[11px]">
                <button
                  onClick={() => setActiveLightingMode('dramatic')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeLightingMode === 'dramatic' ? 'bg-[#B49A75] text-[#090909] font-semibold' : 'text-[#929292] hover:text-white'
                  }`}
                >
                  Silhouette
                </button>
                <button
                  onClick={() => setActiveLightingMode('headlights')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeLightingMode === 'headlights' ? 'bg-[#B49A75] text-[#090909] font-semibold' : 'text-[#929292] hover:text-white'
                  }`}
                >
                  Matrix Light
                </button>
                <button
                  onClick={() => setActiveLightingMode('profile')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeLightingMode === 'profile' ? 'bg-[#B49A75] text-[#090909] font-semibold' : 'text-[#929292] hover:text-white'
                  }`}
                >
                  Side Aero
                </button>
                <button
                  onClick={() => setActiveLightingMode('full')}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    activeLightingMode === 'full' ? 'bg-[#B49A75] text-[#090909] font-semibold' : 'text-[#929292] hover:text-white'
                  }`}
                >
                  Full Reveal
                </button>
              </div>
            </div>

            {/* Reveal Scrub Controller Bar */}
            <div className="w-full max-w-xl mx-auto mt-6 flex flex-col items-center gap-2 z-20">
              <div className="w-full flex items-center justify-between text-[11px] text-[#929292] font-mono">
                <span className="flex items-center gap-1.5">
                  <Eye className="w-3 h-3 text-[#B49A75]" /> Studio Exposure
                </span>
                <span className="tabular-nums">{Math.round(revealProgress * 100)}% Illuminated</span>
              </div>
              <input
                type="range"
                min="0.25"
                max="1.0"
                step="0.01"
                value={revealProgress}
                onChange={(e) => setRevealProgress(parseFloat(e.target.value))}
                className="w-full h-1 bg-white/[0.1] rounded-lg appearance-none cursor-pointer accent-[#B49A75]"
                aria-label="Adjust studio illumination"
              />
            </div>
          </div>
        )}
      </div>

      {/* Bottom KPI Bar & Primary Actions */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 z-20 pt-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 md:p-6 bg-[#111111]/80 backdrop-blur-md border border-white/[0.08] rounded-sm">
          <div>
            <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#929292]">Output</div>
            <div className="text-lg sm:text-xl md:text-2xl font-serif text-[#F5F3EF] mt-0.5 tabular-nums">
              {vehicle.horsepower} <span className="text-xs font-sans text-[#B49A75]">HP</span>
            </div>
          </div>
          <div>
            <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#929292]">0–100 km/h</div>
            <div className="text-lg sm:text-xl md:text-2xl font-serif text-[#F5F3EF] mt-0.5 tabular-nums">
              {vehicle.acceleration} <span className="text-xs font-sans text-[#B49A75]">sec</span>
            </div>
          </div>
          <div>
            <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#929292]">Max Velocity</div>
            <div className="text-lg sm:text-xl md:text-2xl font-serif text-[#F5F3EF] mt-0.5 tabular-nums">
              {vehicle.maximumSpeed} <span className="text-xs font-sans text-[#B49A75]">km/h</span>
            </div>
          </div>
          <div className="col-span-2 sm:col-span-1 flex items-center justify-center sm:justify-end">
            <button
              onClick={() => openTestDriveModal(vehicle.id)}
              className="w-full py-3 px-5 text-xs font-semibold uppercase tracking-[0.15em] bg-[#B49A75] text-[#090909] hover:bg-[#c5ad8b] transition-colors cursor-pointer text-center whitespace-nowrap shadow-sm"
            >
              Test Drive Vehicle
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

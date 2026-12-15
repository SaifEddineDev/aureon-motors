import React, { useState } from 'react';
import { Vehicle } from '../../types/vehicle';
import { useRouter } from '../../context/RouterContext';
import { 
  ArrowDown, 
  Box, 
  Sparkles
} from 'lucide-react';
import { AureonEmblem } from '../brand/AureonLogo';

interface MonumentalEditorialHeroProps {
  vehicle: Vehicle;
}

interface PerspectiveAngle {
  number: number;
  id: string;
  label: string;
  sublabel: string;
  image: string;
}

export const MonumentalEditorialHero: React.FC<MonumentalEditorialHeroProps> = ({ vehicle }) => {
  const { openTestDriveModal } = useRouter();
  const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

  // All 5 angles are full car perspectives with zero ground floor and transparent backgrounds
  const perspectives: PerspectiveAngle[] = [
    {
      number: 1,
      id: 'profile',
      label: 'Side Aerodynamic Profile',
      sublabel: 'Teardrop Silhouette & Lowered PASM',
      image: publicAsset('assets/porsche_hero_profile.png')
    },
    {
      number: 2,
      id: 'front-quarter',
      label: 'Dynamic Front 3/4',
      sublabel: 'Illuminated HD-Matrix & Aero Slats',
      image: publicAsset('assets/porsche_hero_front.png')
    },
    {
      number: 3,
      id: 'rear-quarter',
      label: 'Dynamic Rear 3/4',
      sublabel: 'Continuous LED Bar & Wide Haunches',
      image: publicAsset('assets/porsche_hero_rear.png')
    },
    {
      number: 4,
      id: 'full-front',
      label: 'Direct Front Matrix View',
      sublabel: 'Quad-LED Signature & Track Width',
      image: publicAsset('assets/porsche_hero_full_front.png')
    },
    {
      number: 5,
      id: 'full-rear',
      label: 'Direct Rear Diffuser View',
      sublabel: 'Dual Sports Exhaust & Active Spoiler',
      image: publicAsset('assets/porsche_hero_full_rear.png')
    }
  ];

  const [activeAngleIndex, setActiveAngleIndex] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  const currentAngle = perspectives[activeAngleIndex] || perspectives[0];

  const handleAngleSelect = (index: number) => {
    if (index === activeAngleIndex) return;
    setIsTransitioning(true);
    setActiveAngleIndex(index);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 250);
  };

  const scrollTo3DStudio = () => {
    const nextSection = document.getElementById('cinematic-3d-reveal') || document.querySelector('section:nth-of-type(2)');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollBy({ top: window.innerHeight * 0.95, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-[auto] sm:min-h-[88vh] md:min-h-[92vh] max-h-[980px] bg-[#090909] text-[#F5F3EF] flex flex-col justify-between overflow-hidden pt-20 sm:pt-22 md:pt-24 pb-3 sm:pb-5 select-none border-b border-white/[0.08]">
      {/* Background Radial Glow & Dark Luxury Vignette */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 45%, rgba(180, 154, 117, 0.09) 0%, rgba(9, 9, 9, 0.98) 75%)'
        }}
      />

      {/* Subtle Precision Grid Lines */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: 'linear-gradient(to right, #B49A75 1px, transparent 1px), linear-gradient(to bottom, #B49A75 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }}
      />

      {/* ------------------------------------------------------------- */}
      {/* TOP HEADER: Refined Brand Signature (Mobile optimized, single line) */}
      {/* ------------------------------------------------------------- */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-3 sm:px-6 text-center mt-1 sm:mt-0 translate-y-2 sm:translate-y-4 md:translate-y-5">
        <div className="inline-flex items-center justify-center gap-2 sm:gap-3 max-w-full">
          <span className="hidden sm:inline-block h-[1px] w-6 sm:w-14 bg-gradient-to-r from-transparent to-[#B49A75]/60" />
          <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs md:text-sm font-mono uppercase tracking-[0.14em] sm:tracking-[0.3em] text-[#B49A75] font-semibold whitespace-nowrap">
            <AureonEmblem className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" theme="gold" />
            <span>Porsche</span>
            <span className="text-[#B49A75]/40 text-[9px]" aria-hidden="true">·</span>
            <span>Aureon Atelier</span>
          </div>
          <span className="hidden sm:inline-block h-[1px] w-6 sm:w-14 bg-gradient-to-l from-transparent to-[#B49A75]/60" />
        </div>
        <div className="text-[9px] sm:text-[10px] md:text-[11px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#929292] mt-0.5 sm:mt-1 flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap">
          <span>Stuttgart Engineering</span>
          <span className="text-white/20">/</span>
          <span>Flagship 2024 GTS</span>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* MAIN VIEWPORT: Edge-to-Edge Typography & Pure Cutout Car     */}
      {/* ------------------------------------------------------------- */}
      <div className="relative w-full flex-1 flex flex-col items-center justify-center my-auto min-h-[250px] sm:min-h-[480px] md:min-h-[540px]">
        
        {/* Monumental Background Typography - Lower on mobile to touch the car roof */}
        <div 
          className="absolute inset-x-0 top-8 sm:top-14 md:top-18 flex items-start justify-center pointer-events-none select-none z-0 overflow-hidden w-full px-2 sm:px-4"
          aria-hidden="true"
        >
          <span 
            className="w-full text-center font-sans font-black uppercase tracking-tighter leading-none whitespace-nowrap text-white/[0.035] sm:text-white/[0.045] transition-all duration-700"
            style={{
              fontSize: 'clamp(2rem, 9.4vw, 12.6rem)',
              textShadow: '0 0 40px rgba(180, 154, 117, 0.05)'
            }}
          >
            911 CARRERA GTS
          </span>
        </div>

        {/* Central Vehicle Image Presentation - Tightened margins and raised on mobile */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-2 sm:px-6 md:px-10 flex flex-col items-center justify-center -mt-2 sm:mt-6 md:mt-8">
          <div className="relative w-full h-[260px] sm:h-[62vh] md:h-[68vh] max-h-[760px] flex items-center justify-center">
            
            {/* Ground Shadow Sheen under the car */}
            <div 
              className="absolute bottom-2 sm:bottom-10 inset-x-8 sm:inset-x-20 h-10 sm:h-20 bg-black/90 blur-xl sm:blur-2xl rounded-full pointer-events-none z-0"
            />

            {/* Clean Full Car Transparent Cutout Image - Mobile tuned with lateral breathing space */}
            <img
              key={currentAngle.id}
              src={currentAngle.image}
              alt={`${vehicle.brand} ${vehicle.model} - ${currentAngle.label}`}
              className={`w-full h-full object-contain filter drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)] transition-all duration-500 ease-out transform ${
                activeAngleIndex === 0 
                  ? 'scale-[0.90] sm:scale-124 md:scale-130' 
                  : 'scale-[0.88] sm:scale-115 md:scale-120'
              } ${
                isTransitioning ? 'opacity-30 scale-[1.02] blur-[1px]' : 'opacity-100 blur-0'
              }`}
            />
          </div>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* RIGHT VERTICAL PAGINATION (Reference: ○ ○ ○ (4) ○)             */}
        {/* ------------------------------------------------------------- */}
        <div className="absolute right-2 sm:right-8 md:right-12 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2 sm:gap-4">
          {perspectives.map((angle, idx) => {
            const isActive = idx === activeAngleIndex;
            return (
              <button
                key={angle.id}
                onClick={() => handleAngleSelect(idx)}
                className="group relative flex items-center justify-center p-1 cursor-pointer focus:outline-none"
                aria-label={`View perspective ${angle.number}: ${angle.label}`}
              >
                {/* Tooltip on Desktop hover */}
                <div className="absolute right-9 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap bg-[#111111]/95 text-[#F5F3EF] border border-[#B49A75]/30 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider rounded-sm shadow-xl hidden sm:block">
                  <span className="text-[#B49A75] font-bold mr-1">0{angle.number}</span> {angle.label}
                </div>

                {isActive ? (
                  // Active indicator matching reference (4): circle ring enclosing the number - smaller on mobile
                  <div className="w-5.5 h-5.5 sm:w-8 sm:h-8 rounded-full border-2 border-[#B49A75] bg-[#B49A75]/20 flex items-center justify-center text-[9px] sm:text-[11px] font-mono font-bold text-[#F5F3EF] shadow-[0_0_12px_rgba(180,154,117,0.35)] transition-all transform scale-105 sm:scale-110">
                    {angle.number}
                  </div>
                ) : (
                  // Inactive dot matching reference: clean circular outline - smaller on mobile
                  <div className="w-1.5 h-1.5 sm:w-3.5 sm:h-3.5 rounded-full border border-white/40 group-hover:border-[#B49A75] group-hover:scale-110 transition-all bg-transparent" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* BOTTOM SECTION: Editorial Dossier Box (Left) & Pill Actions (Right) */}
      {/* ------------------------------------------------------------- */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 mt-1 sm:mt-2">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-6 pt-2.5 sm:pt-3.5 border-t border-white/[0.08]">
          
          {/* BOTTOM LEFT: Editorial Dossier Box with Gold Line (Reference Layout) */}
          <div className="border-l-2 border-[#B49A75] pl-4 sm:pl-5 max-w-xl">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs sm:text-sm font-mono font-bold tracking-[0.2em] text-[#F5F3EF] uppercase">
                {vehicle.brand} {vehicle.model} Edition
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-[#B49A75]/15 text-[#B49A75] border border-[#B49A75]/30 rounded-full uppercase tracking-wider">
                Flagship
              </span>
            </div>
            
            <p className="text-xs sm:text-[13px] text-[#929292] font-light leading-relaxed mt-1 line-clamp-3 sm:line-clamp-none">
              Unleash the iconic flat-six lineage in the {vehicle.brand} {vehicle.model} Edition. A masterclass in twin-turbocharged boxer dynamics, sport chronometer package, and center-lock heritage—delivering an unfiltered grand-touring experience.
            </p>

            {/* Telemetry quick metrics */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-2.5 text-[11px] font-mono text-[#B49A75]">
              <span className="flex items-center gap-1">
                <span className="text-[#F5F3EF] font-bold">{vehicle.horsepower}</span> HP
              </span>
              <span className="text-white/20">/</span>
              <span className="flex items-center gap-1">
                <span className="text-[#F5F3EF] font-bold">{vehicle.acceleration}s</span> 0–100 km/h
              </span>
              <span className="text-white/20">/</span>
              <span className="flex items-center gap-1">
                <span className="text-[#F5F3EF] font-bold">{vehicle.maximumSpeed}</span> km/h Max
              </span>
              <span className="text-white/20">/</span>
              <span className="text-[#707070]">{vehicle.transmission}</span>
            </div>
          </div>

          {/* BOTTOM RIGHT: Two Rounded Pill Action Buttons (3D Studio & Reserve Session) */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3.5 self-start lg:self-end">
            
            {/* Pill 1: 3D Atelier Showroom (scrolls to interactive 3D studio below) */}
            <button
              onClick={scrollTo3DStudio}
              className="flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-mono uppercase tracking-[0.16em] rounded-full border border-white/20 bg-white/[0.04] text-[#F5F3EF] hover:bg-white/[0.1] hover:border-white/40 transition-all cursor-pointer whitespace-nowrap shadow-sm"
            >
              <Box className="w-3.5 h-3.5 text-[#B49A75]" />
              <span>3D Atelier Studio</span>
              <ArrowDown className="w-3 h-3 text-[#B49A75]" />
            </button>

            {/* Pill 2: Primary Action - Reserve Test Drive Session */}
            <button
              onClick={() => openTestDriveModal(vehicle.id)}
              className="flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-mono font-bold uppercase tracking-[0.18em] rounded-full bg-[#B49A75] text-[#090909] hover:bg-[#c5ad8b] transition-all cursor-pointer whitespace-nowrap shadow-lg shadow-[#B49A75]/20 hover:shadow-[#B49A75]/35 hover:scale-[1.02]"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#090909]" />
              <span>Reserve Session</span>
            </button>

          </div>

        </div>
      </div>
    </section>
  );
};

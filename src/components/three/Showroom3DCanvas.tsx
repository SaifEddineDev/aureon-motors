import React, { useState, useEffect, useRef } from 'react';
import { Vehicle } from '../../types/vehicle';
import { useRouter } from '../../context/RouterContext';
import {
  RotateCcw,
  Camera,
  X,
  Palette,
  Sun,
  Eye,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Maximize2,
  KeyRound
} from 'lucide-react';
import { CustomSelect } from '../ui/CustomSelect';

interface Showroom3DCanvasProps {
  vehicle: Vehicle;
}

export interface HotspotItem {
  id: string;
  name: string;
  xPercent: number; // percentage coordinate on the real car image
  yPercent: number;
  title: string;
  description: string;
  targetView: 'front' | 'quarter' | 'profile' | 'rear' | 'cockpit';
}

/**
 * Clean vehicle title component that guarantees digits (such as 911, 4, 8)
 * are rendered with clear Arabic numbers '1' rather than Roman numerals 'I'.
 */
/**
 * Clean vehicle title component that guarantees digits (such as 911, 4, 8)
 * are rendered with clear Arabic numbers '1' rather than Roman numerals 'I'.
 */
export const CleanVehicleTitle: React.FC<{
  brand?: string;
  model: string;
  className?: string;
  highlightDigits?: boolean;
}> = ({ brand, model, className = '', highlightDigits = false }) => {
  const fullText = brand ? `${brand} ${model}` : model;
  const parts = fullText.split(/(\d+)/);
  return (
    <span className={className}>
      {parts.map((part, i) =>
        /\d+/.test(part) ? (
          <span
            key={i}
            className={`font-sans font-bold tracking-normal inline-block ${
              highlightDigits ? 'text-[#B49A75]' : ''
            }`}
            style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
          >
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
};

export const Showroom3DCanvas: React.FC<Showroom3DCanvasProps> = ({ vehicle }) => {
  const { openTestDriveModal } = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  // Available camera perspectives of the real vehicle
  const perspectives = [
    {
      id: 'quarter',
      name: '3/4 Dynamic',
      shortName: '3/4',
      image: vehicle.mainImage,
      label: 'Three-Quarter Dynamic Perspective'
    },
    {
      id: 'front',
      name: 'Front Matrix',
      shortName: 'Front',
      image: vehicle.heroRevealImage || vehicle.mainImage,
      label: 'Front Matrix LED Aspect'
    },
    {
      id: 'profile',
      name: 'Side Aero',
      shortName: 'Profile',
      image: vehicle.exteriorPerspectives.find(p => p.id === 'profile')?.image || vehicle.mainImage,
      label: 'Aerodynamic Silhouette'
    },
    {
      id: 'rear',
      name: 'Aero Rear',
      shortName: 'Rear',
      image: vehicle.exteriorPerspectives.find(p => p.id === 'wheels')?.image || vehicle.mainImage,
      label: 'Forged Wheels & Brembo Caliper'
    },
    {
      id: 'cockpit',
      name: 'Cockpit',
      shortName: 'Cockpit',
      image: vehicle.interiorFeatures[0]?.image || vehicle.mainImage,
      label: 'Driver Monoposto Cockpit'
    }
  ];

  const [currentPerspectiveIndex, setCurrentPerspectiveIndex] = useState(0);
  const currentPerspective = perspectives[currentPerspectiveIndex] || perspectives[0];

  // Configurator states
  const colors = vehicle.availableColors || [
    { id: 'gold', name: 'Champagne Aurum', hex: '#B49A75' },
    { id: 'black', name: 'Obsidian Magno', hex: '#111111' },
    { id: 'silver', name: 'GT Liquid Silver', hex: '#D1D5DB' },
    { id: 'emerald', name: 'Racing Emerald', hex: '#1C3A27' },
    { id: 'crimson', name: 'Apex Crimson', hex: '#8B1E22' },
    { id: 'sapphire', name: 'Marina Blue', hex: '#1E3A8A' }
  ];

  const [selectedColor, setSelectedColor] = useState(colors[0].hex);
  const [lightingPreset, setLightingPreset] = useState<'studio' | 'midnight' | 'spotlight'>('studio');
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<HotspotItem | null>(null);
  const [headlightBeamActive] = useState(true);

  // Drag-to-Rotate Turntable gesture tracking (mouse + touch)
  const isDragging = useRef(false);
  const startX = useRef(0);
  const accumulatedDelta = useRef(0);

  // Auto-Orbit interval
  useEffect(() => {
    if (!autoOrbit) return;
    const interval = setInterval(() => {
      setCurrentPerspectiveIndex((prev) => (prev + 1) % perspectives.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [autoOrbit, perspectives.length]);

  // Touch & Mouse Drag handlers
  const handleDragStart = (clientX: number) => {
    isDragging.current = true;
    startX.current = clientX;
    accumulatedDelta.current = 0;
    setAutoOrbit(false);
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging.current) return;
    const delta = clientX - startX.current;
    accumulatedDelta.current += delta;
    startX.current = clientX;

    // Shift perspective every 50px of drag
    if (Math.abs(accumulatedDelta.current) > 50) {
      if (accumulatedDelta.current > 0) {
        // Drag right -> previous angle
        setCurrentPerspectiveIndex((prev) => (prev === 0 ? perspectives.length - 1 : prev - 1));
      } else {
        // Drag left -> next angle
        setCurrentPerspectiveIndex((prev) => (prev + 1) % perspectives.length);
      }
      accumulatedDelta.current = 0;
    }
  };

  const handleDragEnd = () => {
    isDragging.current = false;
  };

  // Hotspots on the real car
  const hotspots: HotspotItem[] = [
    {
      id: 'matrix-led',
      name: 'Matrix LED Optics',
      xPercent: 70,
      yPercent: 48,
      targetView: 'front',
      title: 'HD-Matrix Adaptive Laser Array',
      description: 'Over 1.2 million micro-mirrors dynamically shape light beams around oncoming traffic with 600m range.'
    },
    {
      id: 'forged-wheels',
      name: 'Carbon-Ceramic Calipers',
      xPercent: 80,
      yPercent: 66,
      targetView: 'rear',
      title: 'Brembo Gold Monobloc Calipers',
      description: 'Ten-piston monobloc calipers clamping 420mm ventilated silicon-carbide composite discs.'
    },
    {
      id: 'cockpit-interior',
      name: 'Driver Cockpit',
      xPercent: 54,
      yPercent: 40,
      targetView: 'cockpit',
      title: 'Ergonomic Monoposto Interior',
      description: 'Race-Tex sports steering wheel with rotary drive-mode controller and digital high-resolution telemetry HUD.'
    }
  ];

  const handleHotspotClick = (hs: HotspotItem) => {
    setActiveHotspot(hs);
    setAutoOrbit(false);
    const targetIdx = perspectives.findIndex(p => p.id === hs.targetView);
    if (targetIdx !== -1) {
      setCurrentPerspectiveIndex(targetIdx);
    }
  };

  // Compute CSS filter based on selected paint color and lighting preset
  const currentColorObj = colors.find(c => c.hex.toLowerCase() === selectedColor.toLowerCase()) || colors[0];
  
  const getLightingStyle = () => {
    switch (lightingPreset) {
      case 'midnight':
        return {
          filter: `contrast(1.2) brightness(0.9) hue-rotate(180deg) saturate(1.15)`,
          glow: 'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.14) 0%, rgba(9, 9, 9, 0.98) 75%)'
        };
      case 'spotlight':
        return {
          filter: `contrast(1.28) brightness(1.08)`,
          glow: 'radial-gradient(circle at 50% 40%, rgba(180, 154, 117, 0.24) 0%, rgba(9, 9, 9, 0.98) 75%)'
        };
      case 'studio':
      default:
        return {
          filter: `contrast(1.12) brightness(1.02)`,
          glow: 'radial-gradient(circle at 50% 45%, rgba(180, 154, 117, 0.12) 0%, rgba(9, 9, 9, 0.96) 75%)'
        };
    }
  };

  const lightingStyle = getLightingStyle();

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-0 sm:min-h-[660px] md:min-h-[720px] lg:h-[84vh] bg-[#090909] overflow-hidden select-none flex flex-col justify-between"
      data-cursor="DRAG 3D"
      onMouseDown={(e) => handleDragStart(e.clientX)}
      onMouseMove={(e) => handleDragMove(e.clientX)}
      onMouseUp={handleDragEnd}
      onMouseLeave={handleDragEnd}
      onTouchStart={(e) => e.touches[0] && handleDragStart(e.touches[0].clientX)}
      onTouchMove={(e) => e.touches[0] && handleDragMove(e.touches[0].clientX)}
      onTouchEnd={handleDragEnd}
    >
      {/* Background Studio Glow with Reflective Floor */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{ background: lightingStyle.glow }}
      />

      {/* Subtle Studio Concentric Rings on Floor */}
      <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[700px] h-[340px] rounded-full border border-white/[0.05] pointer-events-none" />
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[900px] h-[440px] rounded-full border border-[#B49A75]/[0.08] pointer-events-none" />

      {/* TOP BAR: Model Header & Status Indicators (Fully Mobile-Optimized) */}
      <div className="relative z-20 px-3 sm:px-8 pt-3 sm:pt-6 pb-0.5 sm:pb-0 flex items-start justify-between gap-2 sm:gap-4 pointer-events-none">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.15em] sm:tracking-[0.25em] text-[#B49A75]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B49A75] shrink-0" />
            <span className="truncate">360° Studio Atelier</span>
          </div>
          <h2 className="text-base sm:text-2xl md:text-3xl font-serif font-light text-[#F5F3EF] uppercase tracking-wide mt-0.5 truncate">
            <CleanVehicleTitle brand={vehicle.brand} model={vehicle.model} highlightDigits={true} />
          </h2>
          <div className="text-[11px] font-mono text-[#929292] mt-0.5 hidden sm:block">
            Swipe or drag horizontally to inspect 360° · Real Vehicle Turntable
          </div>
        </div>

        {/* Top Right Quick Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 pointer-events-auto shrink-0">
          <button
            onClick={() => setAutoOrbit(!autoOrbit)}
            className={`p-1.5 sm:px-3 sm:py-1.5 text-[11px] font-mono rounded-xs border transition-colors cursor-pointer flex items-center gap-1.5 shadow-md ${
              autoOrbit
                ? 'bg-[#B49A75] text-[#090909] font-bold border-[#B49A75]'
                : 'bg-[#111111]/90 text-[#929292] hover:text-white border-white/[0.1]'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Auto Orbit</span>
          </button>
        </div>
      </div>

      {/* CENTRAL STAGE: REAL LUXURY CAR TURNTABLE PHOTOGRAPHY (NOT BLENDER) */}
      <div className="relative flex-1 w-full max-w-6xl mx-auto px-2 sm:px-4 flex items-center justify-center my-1 sm:my-auto py-0.5 sm:py-0 cursor-grab active:cursor-grabbing overflow-hidden">
        {/* Headlight Ray Effect */}
        {headlightBeamActive && (
          <div
            className="absolute top-1/4 left-1/3 right-1/4 h-56 pointer-events-none mix-blend-screen opacity-70 transition-opacity duration-700"
            style={{
              background: 'radial-gradient(ellipse at 70% 30%, rgba(255,255,255,0.3) 0%, rgba(180, 154, 117, 0.12) 40%, transparent 70%)'
            }}
          />
        )}

        {/* Real Vehicle Image Frame */}
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] flex items-center justify-center overflow-hidden rounded-sm transition-transform duration-500">
          <img
            src={currentPerspective.image}
            alt={`${vehicle.brand} ${vehicle.model} - ${currentPerspective.name}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain md:object-cover object-center transition-all duration-500 ease-out select-none pointer-events-none transform scale-100 sm:scale-102"
            style={{
              filter: `${lightingStyle.filter}`
            }}
          />

          {/* Color Enamel Tint Overlay (Soft Multiplicative Color Cast on Real Enamel) */}
          <div
            className="absolute inset-0 pointer-events-none mix-blend-color opacity-35 transition-all duration-500"
            style={{ backgroundColor: selectedColor }}
          />

          {/* Wet Floor Reflection Gradient */}
          <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#090909] via-[#090909]/75 to-transparent pointer-events-none" />

          {/* Perspective Indicator Pill */}
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 px-2.5 py-1 bg-black/80 backdrop-blur-md border border-white/[0.1] text-[9px] sm:text-[10px] font-mono uppercase text-[#F5F3EF]">
            {currentPerspective.label} ({currentPerspectiveIndex + 1}/{perspectives.length})
          </div>

          {/* Real Hotspot Pins on Car - Only on Perspective 0 (3/4 Front) and clamped */}
          {currentPerspectiveIndex === 0 && hotspots.map((hs) => (
            <button
              key={hs.id}
              onClick={(e) => {
                e.stopPropagation();
                handleHotspotClick(hs);
              }}
              className="absolute z-20 p-1.5 rounded-full bg-[#090909]/90 border border-[#B49A75] text-[#B49A75] hover:scale-125 hover:bg-[#B49A75] hover:text-[#090909] transition-all cursor-pointer shadow-xl group -translate-x-1/2 -translate-y-1/2"
              style={{
                top: `${hs.yPercent}%`,
                left: `${hs.xPercent}%`
              }}
              aria-label={hs.name}
            >
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-current" />
              <span className="hidden sm:inline-block absolute left-6 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-black/95 text-white text-[10px] font-mono uppercase tracking-wider whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-white/[0.1] pointer-events-none shadow-lg">
                {hs.name}
              </span>
            </button>
          ))}
        </div>

        {/* Hotspot Inspection Popover Card */}
        {activeHotspot && (
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 w-[88%] sm:w-80 p-4 sm:p-5 bg-[#111111]/98 border border-white/[0.15] shadow-2xl rounded-sm backdrop-blur-md animate-fadeIn">
            <div className="flex items-center justify-between text-xs text-[#B49A75] font-mono uppercase tracking-wider mb-2">
              <span>Verified Feature</span>
              <button
                onClick={() => setActiveHotspot(null)}
                className="p-1 text-[#929292] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-base sm:text-lg font-serif text-[#F5F3EF] mb-1.5">{activeHotspot.title}</h3>
            <p className="text-xs text-[#929292] leading-relaxed font-light mb-3">
              {activeHotspot.description}
            </p>
            <button
              onClick={() => setActiveHotspot(null)}
              className="w-full py-1.5 text-[11px] font-mono uppercase tracking-wider bg-white/[0.08] hover:bg-white/[0.15] text-[#F5F3EF] border border-white/[0.1] transition-colors cursor-pointer"
            >
              Return to Turntable
            </button>
          </div>
        )}
      </div>

      {/* BOTTOM CONTROLS DOCK — FULLY STYLED & PERFECT PROPORTIONS ON MOBILE & DESKTOP */}
      <div className="relative z-30 w-[96%] max-w-6xl mx-auto mt-1 sm:mt-0 pb-2 sm:pb-4">
        {/* Toggle Collapse Drawer Pill */}
        <div className="flex justify-center -mb-px">
          <button
            onClick={() => setDockCollapsed(!dockCollapsed)}
            className="px-4 py-1 text-[10px] font-mono uppercase tracking-[0.2em] bg-[#111111]/95 hover:bg-[#181818] border border-white/[0.1] border-b-0 rounded-t-sm text-[#929292] hover:text-[#F5F3EF] transition-colors flex items-center gap-1.5 cursor-pointer shadow-md"
          >
            {dockCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{dockCollapsed ? 'Open Studio Controls' : 'Cinema Mode (Hide)'}</span>
          </button>
        </div>

        {/* Dock Content Bar: Elegant Unified Row (Desktop) & Clean Responsive Stack (Mobile) */}
        {!dockCollapsed && (
          <div className="p-3 sm:p-4 bg-[#111111]/95 border border-white/[0.12] rounded-sm backdrop-blur-md shadow-2xl flex flex-col gap-3 animate-fadeIn">
            
            {/* Desktop Single-Row Layout (lg+) / Tablet & Mobile Stack */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 lg:gap-4">
              
              {/* Module 1: Enamel Paint Swatches (Never clips on mobile) */}
              <div className="flex items-center justify-between gap-2 w-full lg:w-auto shrink-0">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#929292] flex items-center gap-1.5 shrink-0">
                  <Palette className="w-3.5 h-3.5 text-[#B49A75]" />
                  <span className="font-semibold text-white">Enamel:</span>
                  <span className="text-[#B49A75] max-w-[85px] sm:max-w-[120px] truncate font-medium">
                    {currentColorObj.name.split(' ')[0]}
                  </span>
                </div>

                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                  {colors.map((c) => {
                    const isActive = selectedColor.toLowerCase() === c.hex.toLowerCase();
                    return (
                      <button
                        key={c.id}
                        onClick={() => setSelectedColor(c.hex)}
                        className={`w-5.5 h-5.5 sm:w-7 sm:h-7 rounded-full border transition-all cursor-pointer relative shrink-0 ${
                          isActive
                            ? 'border-white ring-2 ring-[#B49A75] ring-offset-1 ring-offset-[#111111] scale-110 shadow-lg'
                            : 'border-white/[0.2] opacity-80 hover:opacity-100 hover:scale-105'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                        aria-label={`Select paint ${c.name}`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Module 2: Camera Perspectives (5 Equal-Width Buttons) */}
              <div className="w-full lg:w-auto">
                <div className="grid grid-cols-5 gap-1 sm:gap-1.5 w-full">
                  {perspectives.map((p, idx) => {
                    const isActive = currentPerspectiveIndex === idx;
                    return (
                      <button
                        key={p.id}
                        onClick={() => {
                          setCurrentPerspectiveIndex(idx);
                          setAutoOrbit(false);
                          setActiveHotspot(null);
                        }}
                        className={`py-2 px-1 text-[10px] sm:text-[11px] font-mono uppercase rounded-xs border transition-all duration-200 cursor-pointer text-center truncate ${
                          isActive
                            ? 'border-[#B49A75] text-[#090909] bg-[#B49A75] font-bold shadow-[0_0_12px_rgba(180,154,117,0.35)]'
                            : 'border-white/[0.1] text-[#929292] hover:text-white hover:border-white/[0.25] bg-[#161616]/80'
                        }`}
                      >
                        <span className="sm:hidden">{p.shortName}</span>
                        <span className="hidden sm:inline">{p.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Module 3: Custom Dropdown Lighting Mode & Prominent TEST DRIVE Button */}
              <div className="grid grid-cols-2 lg:flex items-center gap-2.5 sm:gap-3 w-full lg:w-auto pt-2 lg:pt-0 border-t lg:border-t-0 border-white/[0.08] shrink-0">
                <CustomSelect
                  value={lightingPreset}
                  onChange={(val) => setLightingPreset(val as any)}
                  options={[
                    { value: 'studio', label: 'Atelier Studio' },
                    { value: 'midnight', label: 'Midnight Neon' },
                    { value: 'spotlight', label: 'Spotlight' }
                  ]}
                  icon={<Sun className="w-3.5 h-3.5" />}
                  size="sm"
                  direction="up"
                  className="w-full lg:w-44"
                  buttonClassName="h-[38px] justify-between"
                />

                <button
                  onClick={() => openTestDriveModal(vehicle.id)}
                  className="h-[38px] px-4 sm:px-6 bg-[#B49A75] hover:bg-[#c5ad8b] text-[#090909] font-bold text-xs uppercase font-mono tracking-wider transition-all duration-200 cursor-pointer whitespace-nowrap shadow-md hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-1.5 rounded-xs"
                >
                  <KeyRound className="w-3.5 h-3.5 shrink-0" />
                  <span>Test Drive</span>
                </button>
              </div>

            </div>

          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Vehicle } from '../../types/vehicle';
import { Sparkles, SunMedium, Disc } from 'lucide-react';

interface VehicleInteriorProps {
  vehicle: Vehicle;
}

export const VehicleInterior: React.FC<VehicleInteriorProps> = ({ vehicle }) => {
  const [ambientTheme, setAmbientTheme] = useState<'champagne' | 'cyan' | 'crimson' | 'lunar'>('champagne');

  const themes = [
    { id: 'champagne', label: 'Champagne Gold', color: '#B49A75', filter: 'hue-rotate(0deg)' },
    { id: 'cyan', label: 'Glacier Cyan', color: '#38bdf8', filter: 'hue-rotate(160deg)' },
    { id: 'crimson', label: 'Apex Crimson', color: '#ef4444', filter: 'hue-rotate(330deg)' },
    { id: 'lunar', label: 'Lunar White', color: '#f3f4f6', filter: 'saturate(0.4)' }
  ];

  const currentTheme = themes.find(t => t.id === ambientTheme) || themes[0];
  const interiorImage = vehicle.interiorFeatures[0]?.image || vehicle.mainImage;

  return (
    <section className="py-24 bg-[#090909] border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Storytelling & Materials */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs uppercase tracking-[0.25em] text-[#B49A75] font-mono">
              Sensory Environment · Cockpit
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F3EF] leading-tight">
              An Atelier for the Senses
            </h2>
            <p className="text-sm text-[#929292] font-light leading-relaxed">
              Step inside {vehicle.model}. Designed around driver ergonomics, every switch delivers tactile mechanical feedback. Upholstered in bespoke {vehicle.interiorColor} with acoustic insulation keeping engine roar purely symphonic.
            </p>

            {/* Materials Breakdown */}
            <div className="space-y-4 pt-4 border-t border-white/[0.08]">
              <div className="flex items-start gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-[#B49A75] mt-2 shrink-0" />
                <div>
                  <div className="text-xs font-semibold text-[#F5F3EF] uppercase tracking-wider">
                    Full-Grain Nappa & Race-Tex
                  </div>
                  <div className="text-xs text-[#929292] mt-0.5">
                    Hand-inspected hide free of natural blemishes, treated with organic oils for supple grip.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-[#B49A75] mt-2 shrink-0" />
                <div>
                  <div className="text-xs font-semibold text-[#F5F3EF] uppercase tracking-wider">
                    Dry Carbon & Billet Aluminum
                  </div>
                  <div className="text-xs text-[#929292] mt-0.5">
                    Structural center console trim sculpted from lightweight matte twill carbon composite.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-[#B49A75] mt-2 shrink-0" />
                <div>
                  <div className="text-xs font-semibold text-[#F5F3EF] uppercase tracking-wider">
                    Burmester / Meridian High-End Sound
                  </div>
                  <div className="text-xs text-[#929292] mt-0.5">
                    Discrete 3D spatial acoustic channels calibrated for the vehicle’s specific cabin geometry.
                  </div>
                </div>
              </div>
            </div>

            {/* Ambient Lighting Controller */}
            <div className="pt-4">
              <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider mb-2.5">
                <div className="flex items-center gap-1.5 text-[#929292]">
                  <SunMedium className="w-3.5 h-3.5 text-[#B49A75]" />
                  <span>Ambient Mood:</span>
                </div>
                <span className="text-[#B49A75] font-semibold truncate">{currentTheme.label}</span>
              </div>
              
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2 w-full">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setAmbientTheme(t.id as any)}
                    className={`flex items-center justify-center gap-1.5 px-2 py-2 text-xs border rounded-xs transition-all cursor-pointer text-center ${
                      ambientTheme === t.id
                        ? 'border-[#B49A75] text-[#F5F3EF] bg-[#B49A75]/15 font-semibold shadow-[0_0_10px_rgba(180,154,117,0.2)]'
                        : 'border-white/[0.08] text-[#929292] hover:text-white hover:border-white/[0.2] bg-[#111111]/80'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0 shadow-sm"
                      style={{ backgroundColor: t.color }}
                    />
                    <span className="text-[10px] sm:text-[11px] font-mono truncate">{t.label.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Large Cockpit Image with Glow */}
          <div className="lg:col-span-7 relative">
            {/* Ambient Light Spill Effect */}
            <div
              className="absolute -inset-2 rounded-lg opacity-40 blur-xl pointer-events-none transition-all duration-700"
              style={{ backgroundColor: currentTheme.color }}
            />

            <div className="relative aspect-[16/10] bg-[#111111] overflow-hidden rounded-sm border border-white/[0.1]">
              <img
                src={interiorImage}
                alt="Cockpit Interior Architecture"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-all duration-700"
                style={{
                  filter: `brightness(0.95) contrast(1.05) ${ambientTheme === 'champagne' ? '' : currentTheme.filter}`
                }}
              />

              {/* Cockpit Overlay Details */}
              <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-md border border-white/[0.1] text-[11px] font-mono text-[#F5F3EF] flex items-center gap-2">
                <Disc className="w-3 h-3 text-[#B49A75] animate-spin" />
                <span>Telemetry Sync: Active</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-center justify-between">
                <div className="text-xs text-[#F5F3EF] font-mono">
                  {vehicle.interiorColor}
                </div>
                <div className="text-[11px] text-[#929292] font-mono">
                  Bespoke Handcrafted Trim
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

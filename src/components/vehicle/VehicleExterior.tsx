import React, { useState } from 'react';
import { Vehicle } from '../../types/vehicle';
import { Compass, Info, Maximize2, ShieldCheck } from 'lucide-react';

interface VehicleExteriorProps {
  vehicle: Vehicle;
}

export const VehicleExterior: React.FC<VehicleExteriorProps> = ({ vehicle }) => {
  const [selectedPerspectiveIndex, setSelectedPerspectiveIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  const perspectives = vehicle.exteriorPerspectives.length > 0 
    ? vehicle.exteriorPerspectives 
    : [
        {
          id: 'front',
          name: 'Front Aspect',
          image: vehicle.mainImage,
          caption: 'Signature lighting geometry and aggressive aerodynamics.'
        }
      ];

  const currentPerspective = perspectives[selectedPerspectiveIndex] || perspectives[0];

  const hotspots = [
    {
      id: 'aero',
      x: '28%',
      y: '68%',
      title: 'Active Aero Intake Sockets',
      description: 'Computer-controlled louvres open at high thermal demand and close to cut drag to 0.29 Cd.'
    },
    {
      id: 'brakes',
      x: '62%',
      y: '72%',
      title: 'Carbon-Ceramic Braking Matrix',
      description: 'Multi-piston monobloc calipers clamping 420mm ventilated silicon-carbide composite discs.'
    },
    {
      id: 'chassis',
      x: '78%',
      y: '42%',
      title: 'Structural Carbon Monocoque',
      description: 'High-tensile lightweight carbon weaves ensuring track-honed torsional stiffness.'
    }
  ];

  return (
    <section className="py-24 bg-[#090909] border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-[#B49A75] font-mono mb-2">
              Perspective Analysis · Exterior
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F3EF]">
              Sculpted by the Wind
            </h2>
          </div>
          <p className="text-sm text-[#929292] max-w-md font-light leading-relaxed">
            Every curve on the {vehicle.model} serves an aerodynamic purpose. Airflow is channeled along the low hood line into active radiator conduits.
          </p>
        </div>

        {/* Interactive Perspective Selector Tabs */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto pb-3 sm:pb-4 scrollbar-none mb-4 sm:mb-6">
          {perspectives.map((persp, idx) => {
            const isActive = selectedPerspectiveIndex === idx;
            return (
              <button
                key={persp.id}
                onClick={() => setSelectedPerspectiveIndex(idx)}
                className={`px-3 sm:px-4 py-2 sm:py-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-[0.1em] sm:tracking-[0.15em] font-medium transition-all whitespace-nowrap cursor-pointer border rounded-xs shrink-0 ${
                  isActive
                    ? 'border-[#B49A75] text-[#090909] bg-[#B49A75] font-bold shadow-md'
                    : 'border-white/[0.08] text-[#929292] hover:text-[#F5F3EF] hover:border-white/[0.2] bg-[#111111]/80'
                }`}
              >
                {persp.name}
              </button>
            );
          })}
        </div>

        {/* Main Canvas Viewer */}
        <div className="relative aspect-[4/3] sm:aspect-[16/9] w-full bg-[#111111] overflow-hidden rounded-sm border border-white/[0.08] group">
          <img
            src={currentPerspective.image}
            alt={currentPerspective.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-[1.02]"
          />

          {/* Interactive Inspection Hotspots */}
          {hotspots.map((hs) => {
            const isOpened = activeHotspot === hs.id;
            return (
              <div
                key={hs.id}
                className="absolute z-20"
                style={{ top: hs.y, left: hs.x }}
              >
                <button
                  onClick={() => setActiveHotspot(isOpened ? null : hs.id)}
                  className="relative flex items-center justify-center w-6 h-6 rounded-full bg-[#090909]/90 border border-[#B49A75] text-[#B49A75] hover:scale-125 transition-transform cursor-pointer shadow-lg"
                  aria-label={hs.title}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B49A75]" />
                </button>

                {/* Hotspot Popover Tooltip */}
                {isOpened && (
                  <div className="absolute left-7 -top-6 w-56 sm:w-64 p-3 bg-[#111111]/95 backdrop-blur-md border border-white/[0.15] shadow-2xl z-30 text-xs rounded-xs">
                    <div className="font-serif text-[#F5F3EF] font-semibold text-xs sm:text-sm mb-1">
                      {hs.title}
                    </div>
                    <div className="text-[#929292] text-[10px] sm:text-[11px] leading-relaxed">
                      {hs.description}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Bottom Caption Overlay */}
          <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-6 bg-gradient-to-t from-black/95 via-black/80 sm:via-black/40 to-transparent flex flex-col md:flex-row md:items-end justify-between gap-2 sm:gap-4 z-10">
            <div>
              <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#B49A75]">
                {currentPerspective.name}
              </div>
              <div className="text-xs sm:text-sm md:text-base font-light text-[#F5F3EF] mt-0.5 max-w-xl leading-relaxed line-clamp-2 sm:line-clamp-none">
                {currentPerspective.caption}
              </div>
            </div>
            <div className="text-[10px] sm:text-[11px] font-mono text-[#929292] hidden sm:block shrink-0">
              Click pins to inspect aerodynamics
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

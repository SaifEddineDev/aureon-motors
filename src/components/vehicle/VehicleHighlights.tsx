import React from 'react';
import { Vehicle } from '../../types/vehicle';
import { ArrowUpRight } from 'lucide-react';

interface VehicleHighlightsProps {
  vehicle: Vehicle;
}

export const VehicleHighlights: React.FC<VehicleHighlightsProps> = ({ vehicle }) => {
  return (
    <section className="py-24 bg-[#090909] border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-[#B49A75] font-mono mb-2">
              Hallmarks · Engineering Feats
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F3EF]">
              Defining Characteristics
            </h2>
          </div>
          <p className="text-sm text-[#929292] max-w-md font-light leading-relaxed">
            The extraordinary happens when engineering discipline meets uncompromising aesthetic intent. Here is what separates this chassis from the ordinary.
          </p>
        </div>

        {/* Editorial Storytelling Grid (Anti-icon-grid: large editorial cards with quantitative proof and typography) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {vehicle.highlights.map((item, index) => (
            <div
              key={index}
              className="p-8 bg-[#111111]/70 border border-white/[0.08] rounded-sm hover:border-[#B49A75]/50 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Metric Hero Tag */}
                {item.metric && (
                  <div className="mb-6 pb-6 border-b border-white/[0.06] flex items-baseline justify-between">
                    <span className="text-3xl sm:text-4xl font-serif text-[#B49A75] tabular-nums">
                      {item.metric}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#929292]">
                      {item.metricLabel}
                    </span>
                  </div>
                )}

                <div className="text-xs uppercase tracking-[0.2em] font-mono text-[#929292] mb-1">
                  0{index + 1} · {item.subtitle}
                </div>
                <h3 className="text-xl sm:text-2xl font-serif text-[#F5F3EF] mb-3 group-hover:text-[#B49A75] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#929292] font-light leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-8 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs text-[#929292]">
                <span className="font-mono text-[11px]">Factory Specification</span>
                <span className="text-[#B49A75] group-hover:translate-x-1 transition-transform">
                  Explore Dynamics →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

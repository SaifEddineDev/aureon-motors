import React from 'react';
import { Vehicle } from '../../types/vehicle';
import { getStoredVehicles } from '../../data/vehicles';
import { useRouter } from '../../context/RouterContext';
import { CleanVehicleTitle } from '../three/Showroom3DCanvas';
import { ArrowUpRight } from 'lucide-react';

interface RelatedVehiclesProps {
  currentVehicle: Vehicle;
}

export const RelatedVehicles: React.FC<RelatedVehiclesProps> = ({ currentVehicle }) => {
  const { navigate } = useRouter();
  const allVehicles = getStoredVehicles();

  // Find 3 related vehicles: match category or brand first, excluding current vehicle
  const related = allVehicles
    .filter((v) => v.id !== currentVehicle.id)
    .sort((a, b) => {
      let scoreA = 0;
      let scoreB = 0;
      if (a.category === currentVehicle.category) scoreA += 3;
      if (b.category === currentVehicle.category) scoreB += 3;
      if (a.brand === currentVehicle.brand) scoreA += 2;
      if (b.brand === currentVehicle.brand) scoreB += 2;
      return scoreB - scoreA;
    })
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section className="py-24 bg-[#090909] border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-[#B49A75] font-mono mb-2">
              Related Chasses · Showroom
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F5F3EF]">
              Comparable Masterpieces
            </h2>
          </div>
          <button
            onClick={() => navigate('/collection')}
            className="text-xs font-mono uppercase tracking-wider text-[#B49A75] hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
          >
            <span>View Complete Collection</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3 Related Vehicle Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {related.map((veh) => (
            <div
              key={veh.id}
              onClick={() => navigate(`/vehicles/${veh.slug}`)}
              className="group cursor-pointer bg-[#111111]/80 border border-white/[0.08] hover:border-[#B49A75]/60 transition-all duration-300 rounded-sm overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#090909]">
                  <img
                    src={veh.mainImage}
                    alt={`${veh.brand} ${veh.model}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 px-2 py-0.5 bg-black/70 backdrop-blur-md text-[10px] font-mono text-[#F5F3EF] border border-white/[0.08]">
                    {veh.category}
                  </div>
                  <div className="absolute bottom-3 right-3 px-2 py-0.5 bg-black/70 backdrop-blur-md text-[11px] font-mono text-[#B49A75]">
                    {veh.horsepower} HP · {veh.acceleration}s
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#929292]">
                    {veh.brand} · {veh.year}
                  </div>
                  <h3 className="text-xl font-serif text-[#F5F3EF] mt-1 group-hover:text-[#B49A75] transition-colors">
                    <CleanVehicleTitle brand="" model={veh.model} />
                  </h3>
                  <p className="text-xs text-[#929292] font-light mt-2 line-clamp-2">
                    {veh.tagline}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-white/[0.06] mt-4 flex items-center justify-between text-xs">
                <span className="font-serif text-[#F5F3EF] text-lg tabular-nums">
                  {veh.price.toLocaleString()} TND
                </span>
                <span className="font-mono text-[#B49A75] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Enter Reveal <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

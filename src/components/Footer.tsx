import React from 'react';
import { useRouter } from '../context/RouterContext';
import { ArrowUpRight, Lock } from 'lucide-react';
import { AureonLogo } from './brand/AureonLogo';

export const Footer: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <footer className="bg-[#090909] border-t border-white/[0.08] text-[#929292] text-xs pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/[0.06]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <AureonLogo variant="primary" size="md" showTagline={true} />
            <p className="text-sm text-[#929292] max-w-sm leading-relaxed font-light">
              An exclusive automotive atelier dedicated to high-performance craftsmanship, rare supercars, and personalized concierge procurement.
            </p>
            <div className="flex items-center gap-3 pt-2 text-xs text-[#B49A75]">
              <span>Les Berges du Lac, Tunis</span>
              <span aria-hidden="true">·</span>
              <span>Port El Kantaoui, Sousse</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#F5F3EF] font-semibold">
              Curated Showroom
            </div>
            <ul className="space-y-2.5">
              <li>
                <button
                  onClick={() => navigate('/collection')}
                  className="hover:text-[#F5F3EF] transition-colors flex items-center gap-1 group text-left cursor-pointer"
                >
                  Complete Collection
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#B49A75]" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/vehicles/porsche-911-carrera')}
                  className="hover:text-[#F5F3EF] transition-colors flex items-center gap-1 group text-left cursor-pointer"
                >
                  Porsche 911 GTS Reveal
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#B49A75]" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/vehicles/mercedes-amg-gt')}
                  className="hover:text-[#F5F3EF] transition-colors flex items-center gap-1 group text-left cursor-pointer"
                >
                  Mercedes-AMG GT 63 S
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#B49A75]" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/admin')}
                  className="hover:text-[#F5F3EF] transition-colors flex items-center gap-1.5 group text-left cursor-pointer text-[#707070] hover:text-[#B49A75]"
                >
                  <Lock className="w-3 h-3 text-[#B49A75]/70" />
                  <span>Staff Portal</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#B49A75]" />
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Private Concierge */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#F5F3EF] font-semibold">
              Private Client Desk
            </div>
            <p className="text-xs text-[#929292] leading-relaxed">
              Appointments for private closed-room viewings and nationwide or Mediterranean transit must be scheduled 24 hours in advance.
            </p>
            <div className="pt-1 font-mono text-xs space-y-1 text-[#F5F3EF]">
              <div>Tel: +216 71 860 880</div>
              <div>Direct: concierge@aureonmotors.tn</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#707070]">
          <div>
            © {new Date().getFullYear()} Aureon Motors Tunisia. All rights reserved.
          </div>
          <div className="text-center md:text-right text-[#606060] max-w-md">
            Demonstration inventory, specifications, and photography curated for digital showroom demonstration.
          </div>
        </div>
      </div>
    </footer>
  );
};

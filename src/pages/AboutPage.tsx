import React from 'react';
import { useRouter } from '../context/RouterContext';
import { ShieldCheck, Award, MapPin, ArrowRight } from 'lucide-react';
import { DEALERSHIP_CONFIG } from '../data/vehicles';

export const AboutPage: React.FC = () => {
  const { navigate, openTestDriveModal } = useRouter();

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F3EF] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Editorial Title */}
        <div className="max-w-3xl mb-20">
          <div className="text-xs uppercase tracking-[0.3em] text-[#B49A75] font-mono mb-3">
            Heritage & Vision · The Aureon Atelier
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif text-[#F5F3EF] leading-tight">
            Curators of Automotive Masterpieces
          </h1>
          <p className="text-base text-[#929292] font-light leading-relaxed mt-6">
            Founded in Les Berges du Lac, Tunis and expanded along Sousse’s prestigious Port El Kantaoui, Aureon Motors Tunisia operates as an exclusive sanctuary for the world’s most refined sports cars, supercars, and grand tourers.
          </p>
        </div>

        {/* Narrative Split 1: Philosophy & Standards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16 border-t border-white/[0.08] items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-mono uppercase tracking-widest text-[#B49A75]">
              Chapter 01 · Selection Discipline
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F5F3EF]">
              Only One in Twenty Qualifies
            </h2>
            <p className="text-sm text-[#929292] font-light leading-relaxed">
              We decline over 95% of prospective inventory offerings. Our acquisition committee requires complete manufacturer service books, authenticated DME engine over-rev logs, and unblemished paint depth measurements across all body panels.
            </p>
            <p className="text-sm text-[#929292] font-light leading-relaxed">
              When you purchase through Aureon, you inherit a documented provenance dossier that safeguards long-term collector value.
            </p>
          </div>

          <div className="lg:col-span-6 p-8 bg-[#111111] border border-white/[0.08] rounded-sm space-y-4">
            <div className="text-xs font-mono uppercase text-[#B49A75] tracking-wider">
              180-Point Atelier Diagnosis Protocol
            </div>
            <ul className="space-y-3 text-xs text-[#929292]">
              <li className="flex items-start gap-3">
                <span className="text-[#B49A75] font-mono">01.</span>
                <span>Chassis geometry laser alignment and structural torsion evaluation.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#B49A75] font-mono">02.</span>
                <span>Dyno test verifying torque and power curve against original factory tolerance.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#B49A75] font-mono">03.</span>
                <span>Silicon-carbide brake rotor acoustic thickness measurement and heat cycle audit.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#B49A75] font-mono">04.</span>
                <span>High-frequency paint spectrometer analysis certifying factory original paint.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Narrative Split 2: Showroom Locations */}
        <div className="py-20 border-t border-white/[0.08]">
          <div className="text-center max-w-xl mx-auto mb-16">
            <div className="text-xs uppercase tracking-[0.25em] text-[#B49A75] font-mono mb-2">
              Private Showrooms
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F5F3EF]">
              Discreet Sanctuaries
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {DEALERSHIP_CONFIG.showrooms.map((room, idx) => (
              <div
                key={idx}
                className="p-8 bg-[#111111]/80 border border-white/[0.08] rounded-sm space-y-4"
              >
                <div className="flex items-center gap-2 text-xs font-mono text-[#B49A75] uppercase tracking-wider">
                  <MapPin className="w-4 h-4" />
                  <span>{room.city} Flagship Atelier</span>
                </div>
                <h3 className="text-2xl font-serif text-[#F5F3EF]">
                  {room.address.split(',')[0]}
                </h3>
                <p className="text-xs text-[#929292] leading-relaxed">
                  {room.address}
                </p>
                <div className="pt-4 border-t border-white/[0.06] text-xs font-mono text-[#F5F3EF] space-y-1">
                  <div>Direct Tel: {room.phone}</div>
                  <div className="text-[#707070] text-[11px]">{room.hours}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Closing CTA */}
        <div className="p-12 bg-[#111111] border border-white/[0.08] text-center rounded-sm space-y-6">
          <h2 className="text-3xl sm:text-4xl font-serif text-[#F5F3EF]">
            Experience the Aureon Standard
          </h2>
          <p className="text-xs sm:text-sm text-[#929292] max-w-lg mx-auto font-light">
            Our concierge team is at your disposal for private vehicle viewings, appraisal of your current collection, and bespoke commissioning.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => openTestDriveModal()}
              className="px-8 py-3.5 bg-[#B49A75] text-[#090909] font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#c5ad8b] transition-colors cursor-pointer"
            >
              Book a Test Drive
            </button>
            <button
              onClick={() => navigate('/contact')}
              className="px-8 py-3.5 border border-white/[0.2] hover:border-[#B49A75] text-[#F5F3EF] hover:text-[#B49A75] text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              Contact Concierge
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

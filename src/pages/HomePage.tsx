import React, { useState } from 'react';
import { useRouter } from '../context/RouterContext';
import { getStoredVehicles } from '../data/vehicles';
import { MonumentalEditorialHero } from '../components/home/MonumentalEditorialHero';
import { CinematicReveal } from '../components/vehicle/CinematicReveal';
import { CleanVehicleTitle } from '../components/three/Showroom3DCanvas';
import { CustomSelect } from '../components/ui/CustomSelect';
import { ArrowUpRight, ArrowRight, Shield, Award, KeyRound, SlidersHorizontal } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { navigate, openTestDriveModal } = useRouter();
  const vehicles = getStoredVehicles();

  // Flagship car for cinematic reveal
  const flagshipCar = vehicles.find((v) => v.slug === 'porsche-911-carrera') || vehicles[0];

  // Selected category filter for the homepage showcase
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredFeatured = activeCategory === 'all'
    ? vehicles.slice(0, 3)
    : vehicles.filter(v => v.category.toLowerCase().includes(activeCategory.toLowerCase())).slice(0, 3);

  const categories = [
    { id: 'all', label: 'All Disciplines' },
    { id: 'sports', label: 'Sports & Coupe' },
    { id: 'supercar', label: 'Supercars' },
    { id: 'suv', label: 'Performance SUV' },
    { id: 'sedan', label: 'Executive Sedans' }
  ];

  return (
    <div className="bg-[#090909] text-[#F5F3EF]">
      {/* SECTION 00: MONUMENTAL EDITORIAL HERO (Reference Layout) */}
      <MonumentalEditorialHero vehicle={flagshipCar} />

      {/* SECTION 01: CINEMATIC CAR REVEAL (Interactive 3D Showroom & Studio) */}
      <div id="cinematic-3d-reveal">
        <CinematicReveal vehicle={flagshipCar} />
      </div>

      {/* SECTION 02: FEATURED VEHICLES (Editorial Horizontal Showcase) */}
      <section className="py-28 bg-[#090909] border-t border-white/[0.06] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-[#B49A75] font-mono mb-2">
                Curated Selection · In Stock
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F3EF]">
                Featured Masterpieces
              </h2>
            </div>

            {/* Category Filter Dropdown */}
            <div className="w-full sm:w-64 shrink-0">
              <CustomSelect
                value={activeCategory}
                onChange={(val) => setActiveCategory(val)}
                options={categories.map((cat) => ({
                  value: cat.id,
                  label: cat.label
                }))}
                icon={<SlidersHorizontal className="w-3.5 h-3.5" />}
                className="w-full"
                buttonClassName="py-2.5 uppercase tracking-[0.12em]"
              />
            </div>
          </div>

          {/* Editorial Card Grid (Same dimensions as CollectionPage) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFeatured.map((car) => (
              <div
                key={car.id}
                onClick={() => navigate(`/vehicles/${car.slug}`)}
                className="group cursor-pointer bg-[#111111]/70 border border-white/[0.08] hover:border-[#B49A75]/60 transition-all duration-300 rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#090909]">
                    <img
                      src={car.mainImage}
                      alt={`${car.brand} ${car.model}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-black/75 backdrop-blur-md text-[10px] font-mono uppercase tracking-wider text-[#F5F3EF] border border-white/[0.1]">
                        {car.category}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3">
                      <span className={`px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider border backdrop-blur-md ${
                        car.availability === 'Available'
                          ? 'bg-black/75 text-emerald-400 border-emerald-500/30'
                          : car.availability === 'Reserved'
                          ? 'bg-black/75 text-amber-400 border-amber-500/30'
                          : 'bg-black/75 text-[#929292] border-white/10'
                      }`}>
                        {car.availability}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 px-2 py-0.5 bg-black/80 backdrop-blur-md text-[11px] font-mono text-[#B49A75]">
                      {car.horsepower} HP · {car.acceleration}s
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#929292]">
                      {car.brand} · {car.year}
                    </div>
                    <h3 className="text-xl font-serif text-[#F5F3EF] mt-1 group-hover:text-[#B49A75] transition-colors">
                      <CleanVehicleTitle brand="" model={car.model} />
                    </h3>
                    <p className="text-xs text-[#929292] font-light mt-2 line-clamp-2 leading-relaxed">
                      {car.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-white/[0.06] text-[11px] font-mono text-[#929292]">
                      <div>{car.transmission.split(' ')[0]}</div>
                      <div className="text-right tabular-nums">{car.mileage.toLocaleString()} km</div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 border-t border-white/[0.06] mt-2 flex items-center justify-between text-xs">
                  <span className="font-serif text-[#F5F3EF] text-lg tabular-nums">
                    {car.price.toLocaleString()} TND
                  </span>
                  <span className="font-mono text-[#B49A75] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Dossier <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => navigate('/collection')}
              className="px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] border border-white/[0.15] hover:border-[#B49A75] text-[#F5F3EF] hover:text-[#B49A75] transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span>Explore All {vehicles.length} Vehicles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 03: BRAND PHILOSOPHY (The Art of the Extraordinary) */}
      <section className="py-28 bg-[#111111] border-t border-white/[0.06] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="text-xs uppercase tracking-[0.25em] text-[#B49A75] font-mono">
                The Aureon Philosophy
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F3EF] leading-tight">
                Not Just Motorcars. Mechanical Sculptures.
              </h2>
              <p className="text-sm text-[#929292] font-light leading-relaxed">
                We believe the purchase of a performance vehicle is not a transaction, but an induction into automotive heritage. Every vehicle admitted into the Aureon showroom has passed rigorous dyno benchmarks, provenance history audits, and aesthetic perfection tests.
              </p>
              <div className="pt-2 text-xs font-mono text-[#B49A75] space-y-1">
                <div>Curated in Les Berges du Lac, Tunis & Sousse</div>
                <div>Tunisia & Mediterranean Concierge Delivery</div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-8 bg-[#090909] border border-white/[0.08] rounded-sm space-y-3">
                <span className="text-2xl font-serif text-[#B49A75]">01</span>
                <h3 className="text-lg font-serif text-[#F5F3EF]">Pure Provenance</h3>
                <p className="text-xs text-[#929292] font-light leading-relaxed">
                  Every vehicle is acquired with transparent documentation, verified single-owner histories, and original factory build sheets.
                </p>
              </div>

              <div className="p-8 bg-[#090909] border border-white/[0.08] rounded-sm space-y-3">
                <span className="text-2xl font-serif text-[#B49A75]">02</span>
                <h3 className="text-lg font-serif text-[#F5F3EF]">Master Dyno Certification</h3>
                <p className="text-xs text-[#929292] font-light leading-relaxed">
                  Our motorsport engineers benchmark horsepower, compression ratios, and electronic telemetry before any listing goes live.
                </p>
              </div>

              <div className="p-8 bg-[#090909] border border-white/[0.08] rounded-sm space-y-3">
                <span className="text-2xl font-serif text-[#B49A75]">03</span>
                <h3 className="text-lg font-serif text-[#F5F3EF]">Private Track Sessions</h3>
                <p className="text-xs text-[#929292] font-light leading-relaxed">
                  Prospective buyers receive closed-course evaluations with factory-licensed instructors to experience dynamics unconstrained.
                </p>
              </div>

              <div className="p-8 bg-[#090909] border border-white/[0.08] rounded-sm space-y-3">
                <span className="text-2xl font-serif text-[#B49A75]">04</span>
                <h3 className="text-lg font-serif text-[#F5F3EF]">Bespoke Commissioning</h3>
                <p className="text-xs text-[#929292] font-light leading-relaxed">
                  Paint to sample, titanium exhaust upgrades, and personalized protective wrapping executed in our climate-controlled ateliers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: WHY CHOOSE AUREON (Proof & Service Commitments) */}
      <section className="py-24 bg-[#090909] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-xs uppercase tracking-[0.25em] text-[#B49A75] font-mono mb-2">
              Atelier Standards
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#F5F3EF]">
              Why Collectors Entrust Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="p-6 border border-white/[0.08] bg-[#111111]/50 space-y-3">
              <Shield className="w-6 h-6 text-[#B49A75]" />
              <h3 className="text-lg font-serif text-[#F5F3EF]">Transparent Pricing</h3>
              <p className="text-xs text-[#929292] font-light leading-relaxed">
                Zero hidden dealer surcharges. All Tunisian customs clearance, homologation compliance, and carte grise documentation handled in-house.
              </p>
            </div>

            <div className="p-6 border border-white/[0.08] bg-[#111111]/50 space-y-3">
              <KeyRound className="w-6 h-6 text-[#B49A75]" />
              <h3 className="text-lg font-serif text-[#F5F3EF]">Discreet Handover</h3>
              <p className="text-xs text-[#929292] font-light leading-relaxed">
                Enclosed covered carrier delivery directly to your residence in Tunis, Hammamet, Sousse, or private estate.
              </p>
            </div>

            <div className="p-6 border border-white/[0.08] bg-[#111111]/50 space-y-3">
              <Award className="w-6 h-6 text-[#B49A75]" />
              <h3 className="text-lg font-serif text-[#F5F3EF]">Guaranteed Buyback</h3>
              <p className="text-xs text-[#929292] font-light leading-relaxed">
                Agreed future valuation protocols for clients seeking seasonal portfolio rotations and hypercar acquisitions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: FINAL CINEMATIC CLOSING CTA */}
      <section className="py-32 bg-[#090909] border-t border-white/[0.06] relative overflow-hidden">
        <div 
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, #B49A75 0%, transparent 65%)`
          }}
        />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-6">
          <div className="text-xs uppercase tracking-[0.3em] text-[#B49A75] font-mono">
            The Pinnacle of Driving Awaits
          </div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-serif text-[#F5F3EF] leading-tight">
            Your next drive begins here.
          </h2>
          <p className="text-sm md:text-base text-[#929292] font-light max-w-xl mx-auto leading-relaxed">
            Schedule a private consultation at our Tunis or Sousse ateliers, or commission a test drive with an Aureon driver.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/collection')}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#B49A75] hover:bg-[#c5ad8b] text-[#090909] font-bold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer"
            >
              Explore Collection
            </button>
            <button
              onClick={() => openTestDriveModal()}
              className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-white/[0.2] hover:border-[#B49A75] text-[#F5F3EF] hover:text-[#B49A75] text-xs uppercase tracking-[0.2em] transition-all cursor-pointer"
            >
              Book a Test Drive
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

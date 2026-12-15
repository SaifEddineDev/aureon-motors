import React from 'react';
import { Vehicle } from '../../types/vehicle';
import { AnimatedTachometer } from './AnimatedTachometer';
import { ShieldCheck, Activity, Compass, Cpu, Wrench } from 'lucide-react';

interface VehicleSpecificationsProps {
  vehicle: Vehicle;
}

export const VehicleSpecifications: React.FC<VehicleSpecificationsProps> = ({ vehicle }) => {
  const specs = vehicle.specifications;

  const specRows = [
    { label: 'Powertrain', value: specs.engine, subtext: specs.displacement || 'Forced Induction' },
    { label: 'Maximum Output', value: `${specs.horsepower} HP`, subtext: `${Math.round(specs.horsepower * 0.7355)} kW Peak` },
    { label: 'Torque Curve', value: `${specs.torque} Nm`, subtext: 'Constant torque delivery' },
    { label: 'Sprint (0–100 km/h)', value: `${specs.acceleration} s`, subtext: 'Launch Control active' },
    { label: 'Top Track Speed', value: `${specs.maximumSpeed} km/h`, subtext: 'Aerodynamically delimited' },
    { label: 'Transmission', value: specs.transmission, subtext: specs.driveType + ' Architecture' },
    { label: 'Fuel & Emissions', value: specs.fuelType, subtext: specs.consumption },
    { label: 'Chassis Curb Weight', value: specs.curbWeight, subtext: 'DIN unladen' },
    { label: 'Odometer Mileage', value: `${specs.mileage.toLocaleString()} km`, subtext: `${vehicle.condition} Provenance` },
  ];

  return (
    <section id="technical-specifications" className="py-24 bg-[#090909] border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-14">
          <div className="text-xs uppercase tracking-[0.25em] text-[#B49A75] font-mono mb-2">
            Engineering Precision · Telemetry
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F3EF]">
            Technical Specifications
          </h2>
          <p className="text-sm text-[#929292] font-light mt-2 max-w-xl">
            Factory verified performance benchmarks calibrated under standardized dynamometer conditions.
          </p>
        </div>

        {/* 2-Column Split: Interactive Tachometer Left / Technical Data Grid Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Tachometer & Interactive Launch */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <AnimatedTachometer vehicle={vehicle} />

            <div className="mt-6 p-4 bg-[#111111]/60 border border-white/[0.06] rounded-sm text-xs text-[#929292] space-y-2">
              <div className="flex items-center gap-2 text-[#F5F3EF] font-medium">
                <ShieldCheck className="w-4 h-4 text-[#B49A75]" />
                <span>Certified Dyno Inspection</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Every vehicle at Aureon Motors undergoes a 180-point mechanical diagnosis, compression testing, and dynamometer verification prior to showroom delivery.
              </p>
            </div>
          </div>

          {/* Right Column: Tabular Spec Grid */}
          <div className="lg:col-span-7 bg-[#111111]/70 border border-white/[0.08] rounded-sm p-6 sm:p-8 flex flex-col justify-between">
            <div className="divide-y divide-white/[0.06]">
              {specRows.map((item, idx) => (
                <div
                  key={idx}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 group hover:bg-white/[0.02] px-2 transition-colors"
                >
                  <span className="text-xs font-mono uppercase tracking-wider text-[#929292]">
                    {item.label}
                  </span>
                  <div className="text-left sm:text-right">
                    <span className="text-sm font-medium text-[#F5F3EF] tabular-nums group-hover:text-[#B49A75] transition-colors">
                      {item.value}
                    </span>
                    <span className="block text-[11px] text-[#707070] font-light">
                      {item.subtext}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#929292]">
              <span className="font-mono text-[11px] sm:text-xs">
                <span className="text-[#707070]">Reference: </span>
                <span className="text-[#F5F3EF] tracking-wider">{vehicle.referenceNumber}</span>
              </span>
              <span className="font-mono text-[11px] sm:text-xs text-[#B49A75] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 shrink-0 text-[#B49A75]" />
                <span>{vehicle.location}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { useRouter } from '../context/RouterContext';
import { getStoredVehicles } from '../data/vehicles';
import { CinematicReveal } from '../components/vehicle/CinematicReveal';
import { VehicleExterior } from '../components/vehicle/VehicleExterior';
import { VehicleInterior } from '../components/vehicle/VehicleInterior';
import { VehicleSpecifications } from '../components/vehicle/VehicleSpecifications';
import { VehicleHighlights } from '../components/vehicle/VehicleHighlights';
import { VehicleGallery } from '../components/vehicle/VehicleGallery';
import { VehicleContactForm } from '../components/vehicle/VehicleContactForm';
import { RelatedVehicles } from '../components/vehicle/RelatedVehicles';
import { CleanVehicleTitle } from '../components/three/Showroom3DCanvas';
import { ArrowLeft, Share2, Compass, Shield, Check } from 'lucide-react';

export const VehicleDetailPage: React.FC = () => {
  const { route, navigate } = useRouter();
  const slug = route.params.slug;
  const vehicles = getStoredVehicles();

  const vehicle = vehicles.find((v) => v.slug === slug) || vehicles[0];

  const [copied, setCopied] = React.useState(false);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!vehicle) {
    return (
      <div className="min-h-screen bg-[#090909] text-[#F5F3EF] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-3xl font-serif text-[#F5F3EF] mb-4">Vehicle Dossier Not Found</h1>
        <p className="text-xs text-[#929292] mb-6">The requested chassis reference may have been acquired or relocated.</p>
        <button
          onClick={() => navigate('/collection')}
          className="px-6 py-2.5 bg-[#B49A75] text-[#090909] font-mono text-xs uppercase"
        >
          Return to Collection
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#090909] text-[#F5F3EF]">
      {/* Sticky Secondary Sub-Nav Bar for Vehicle Navigation */}
      <div className="sticky top-[69px] z-30 bg-[#090909]/90 backdrop-blur-md border-b border-white/[0.08] px-6 md:px-10 py-3 flex items-center justify-between text-xs">
        <button
          onClick={() => navigate('/collection')}
          className="flex items-center gap-2 text-[#929292] hover:text-[#F5F3EF] transition-colors cursor-pointer font-mono"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Collection Inventory</span>
        </button>

        <div className="hidden sm:flex items-center gap-6 font-mono text-[11px] text-[#929292]">
          <CleanVehicleTitle brand={vehicle.brand} model={vehicle.model} />
          <span className="text-[#B49A75] font-serif text-sm tabular-nums">{vehicle.price.toLocaleString()} TND</span>
          <span className="text-[#707070]">Ref: {vehicle.referenceNumber}</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1 bg-white/[0.04] hover:bg-white/[0.08] text-[#929292] hover:text-white rounded-full transition-colors cursor-pointer text-[11px] font-mono"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Share2 className="w-3 h-3" />}
            <span>{copied ? 'Link Copied' : 'Share Dossier'}</span>
          </button>
        </div>
      </div>

      {/* A. CINEMATIC INTRODUCTION & REVEAL */}
      <CinematicReveal vehicle={vehicle} />

      {/* B. EXTERIOR REVEAL & PERSPECTIVES */}
      <VehicleExterior vehicle={vehicle} />

      {/* C. INTERIOR EXPERIENCE & AMBIENT COCKPIT */}
      <VehicleInterior vehicle={vehicle} />

      {/* D. TECHNICAL SPECIFICATIONS & ANIMATED TACHOMETER */}
      <VehicleSpecifications vehicle={vehicle} />

      {/* E. VEHICLE HIGHLIGHTS */}
      <VehicleHighlights vehicle={vehicle} />

      {/* F. FULL-SCREEN HIGH-RES GALLERY */}
      <VehicleGallery vehicle={vehicle} />

      {/* G & H. COMMERCIAL INFORMATION & TEST DRIVE APPOINTMENT */}
      <VehicleContactForm vehicle={vehicle} />

      {/* I. SIMILAR / RELATED VEHICLES */}
      <RelatedVehicles currentVehicle={vehicle} />
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Vehicle } from '../../types/vehicle';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

interface VehicleGalleryProps {
  vehicle: Vehicle;
}

export const VehicleGallery: React.FC<VehicleGalleryProps> = ({ vehicle }) => {
  const images = vehicle.galleryImages.length > 0 
    ? vehicle.galleryImages 
    : [vehicle.mainImage];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'Escape') setLightboxOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, images.length]);

  return (
    <section className="py-24 bg-[#090909] border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-[#B49A75] font-mono mb-2">
              Visual Archive · Gallery
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F3EF]">
              The High-Resolution Archive
            </h2>
          </div>
          <div className="text-xs font-mono text-[#929292]">
            Image <span className="text-[#F5F3EF]">{currentIndex + 1}</span> of {images.length}
          </div>
        </div>

        {/* Primary Selected Display Frame */}
        <div className="relative aspect-[16/9] w-full bg-[#111111] overflow-hidden rounded-sm border border-white/[0.08] group">
          <img
            src={images[currentIndex]}
            alt={`${vehicle.model} perspective ${currentIndex + 1}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transition-all duration-500"
          />

          {/* Navigation Controls */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/60 hover:bg-black/80 text-white rounded-full backdrop-blur-md border border-white/[0.1] transition-all cursor-pointer opacity-80 hover:opacity-100"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/60 hover:bg-black/80 text-white rounded-full backdrop-blur-md border border-white/[0.1] transition-all cursor-pointer opacity-80 hover:opacity-100"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Expand Lightbox Button */}
          <button
            onClick={() => setLightboxOpen(true)}
            className="absolute top-4 right-4 p-2.5 bg-black/60 hover:bg-black/80 text-white rounded-full backdrop-blur-md border border-white/[0.1] transition-all cursor-pointer"
            aria-label="Expand image to fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Thumbnail Carousel Bar */}
        <div className="grid grid-cols-4 gap-3 mt-4">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`relative aspect-[16/9] overflow-hidden rounded-sm border transition-all cursor-pointer ${
                currentIndex === idx
                  ? 'border-[#B49A75] ring-1 ring-[#B49A75]'
                  : 'border-white/[0.08] opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-[#090909]/98 backdrop-blur-xl flex flex-col justify-between p-6">
          <div className="flex items-center justify-between text-xs text-[#929292] font-mono">
            <span>
              {vehicle.brand} {vehicle.model} · Fullscreen Archive
            </span>
            <button
              onClick={() => setLightboxOpen(false)}
              className="p-2 text-white hover:text-[#B49A75] transition-colors cursor-pointer"
              aria-label="Close fullscreen"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
            <img
              src={images[currentIndex]}
              alt="Fullscreen high resolution vehicle"
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain select-none"
            />

            <button
              onClick={prevImage}
              className="absolute left-4 p-4 text-white hover:text-[#B49A75] transition-colors cursor-pointer"
              aria-label="Previous"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 p-4 text-white hover:text-[#B49A75] transition-colors cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>

          <div className="text-center text-xs font-mono text-[#929292]">
            Use Left / Right arrow keys to navigate · Esc to close
          </div>
        </div>
      )}
    </section>
  );
};

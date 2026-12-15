import React, { useState, useMemo } from 'react';
import { useRouter } from '../context/RouterContext';
import { getStoredVehicles } from '../data/vehicles';
import { Search, Filter, RotateCcw, ArrowUpRight, SlidersHorizontal, Check } from 'lucide-react';
import { FilterState } from '../types/vehicle';
import { CleanVehicleTitle } from '../components/three/Showroom3DCanvas';
import { CustomSelect } from '../components/ui/CustomSelect';

export const CollectionPage: React.FC = () => {
  const { navigate } = useRouter();
  const vehicles = getStoredVehicles();

  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    brand: 'All',
    category: 'All',
    priceRange: [0, 1000000],
    yearRange: [2022, 2025],
    fuelType: 'All',
    transmission: 'All',
    availability: 'All',
    sortBy: 'price-desc'
  });

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Extract unique filter options from dataset
  const brands = useMemo(() => ['All', ...Array.from(new Set(vehicles.map((v) => v.brand)))], [vehicles]);
  const categories = useMemo(() => ['All', ...Array.from(new Set(vehicles.map((v) => v.category)))], [vehicles]);
  const availabilities = useMemo(() => ['All', ...Array.from(new Set(vehicles.map((v) => v.availability)))], [vehicles]);

  // Filter & sort logic
  const filteredVehicles = useMemo(() => {
    return vehicles
      .filter((car) => {
        // Search query
        if (filters.searchQuery.trim()) {
          const q = filters.searchQuery.toLowerCase();
          const matchName = `${car.brand} ${car.model} ${car.trim || ''}`.toLowerCase().includes(q);
          const matchDesc = car.description.toLowerCase().includes(q);
          const matchEngine = car.engine.toLowerCase().includes(q);
          if (!matchName && !matchDesc && !matchEngine) return false;
        }

        // Brand
        if (filters.brand !== 'All' && car.brand !== filters.brand) return false;

        // Category
        if (filters.category !== 'All' && car.category !== filters.category) return false;

        // Availability
        if (filters.availability !== 'All' && car.availability !== filters.availability) return false;

        // Price
        if (car.price < filters.priceRange[0] || car.price > filters.priceRange[1]) return false;

        // Year
        if (car.year < filters.yearRange[0] || car.year > filters.yearRange[1]) return false;

        return true;
      })
      .sort((a, b) => {
        switch (filters.sortBy) {
          case 'price-asc':
            return a.price - b.price;
          case 'price-desc':
            return b.price - a.price;
          case 'year-desc':
            return b.year - a.year;
          case 'power-desc':
            return b.horsepower - a.horsepower;
          case 'mileage-asc':
            return a.mileage - b.mileage;
          default:
            return 0;
        }
      });
  }, [vehicles, filters]);

  const resetFilters = () => {
    setFilters({
      searchQuery: '',
      brand: 'All',
      category: 'All',
      priceRange: [0, 1000000],
      yearRange: [2022, 2025],
      fuelType: 'All',
      transmission: 'All',
      availability: 'All',
      sortBy: 'price-desc'
    });
  };

  const hasActiveFilters =
    filters.searchQuery !== '' ||
    filters.brand !== 'All' ||
    filters.category !== 'All' ||
    filters.availability !== 'All' ||
    filters.priceRange[1] < 1000000;

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F3EF] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Page Editorial Header */}
        <div className="mb-12">
          <div className="text-xs uppercase tracking-[0.25em] text-[#B49A75] font-mono mb-2">
            The Aureon Portfolio · Showroom Catalog
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#F5F3EF]">
              Our Complete Collection
            </h1>
            <div className="text-xs font-mono text-[#929292]">
              Showing <span className="text-[#F5F3EF] font-bold">{filteredVehicles.length}</span> of {vehicles.length} Acquired Chasses
            </div>
          </div>
        </div>

        {/* Filter Bar & Search Controls */}
        <div className="bg-[#111111]/80 border border-white/[0.08] p-4 sm:p-6 rounded-sm mb-10 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#929292] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by brand, model, engine (e.g. Porsche, V10, AMG)..."
                value={filters.searchQuery}
                onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                className="w-full bg-[#090909] border border-white/[0.1] pl-10 pr-4 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none"
              />
            </div>

            {/* Sorting */}
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="text-xs font-mono text-[#929292] uppercase whitespace-nowrap hidden sm:inline">Sort:</span>
              <CustomSelect
                value={filters.sortBy}
                onChange={(val) => setFilters({ ...filters, sortBy: val as any })}
                options={[
                  { value: 'price-desc', label: 'Price: High to Low' },
                  { value: 'price-asc', label: 'Price: Low to High' },
                  { value: 'power-desc', label: 'Horsepower: Peak' },
                  { value: 'year-desc', label: 'Latest Model Year' },
                  { value: 'mileage-asc', label: 'Lowest Odometer' }
                ]}
                size="sm"
                className="w-48 sm:w-56"
              />

              <button
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className={`md:hidden px-3 py-2 border text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer rounded-xs ${
                  mobileFilterOpen
                    ? 'bg-[#B49A75] text-[#090909] font-bold border-[#B49A75]'
                    : 'bg-[#111111] border-white/[0.12] text-[#F5F3EF]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>
            </div>
          </div>

          {/* Detailed Filters (Desktop Always Visible / Mobile Collapsible) */}
          <div className={`${mobileFilterOpen ? 'block' : 'hidden md:block'} pt-4 border-t border-white/[0.06] space-y-4`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              {/* Brand Filter */}
              <div>
                <CustomSelect
                  label="Manufacturer"
                  value={filters.brand}
                  onChange={(val) => setFilters({ ...filters, brand: val })}
                  options={brands.map((b) => ({
                    value: b,
                    label: b === 'All' ? 'All Manufacturers' : b
                  }))}
                  size="sm"
                  className="w-full"
                />
              </div>

              {/* Category Filter */}
              <div>
                <CustomSelect
                  label="Category"
                  value={filters.category}
                  onChange={(val) => setFilters({ ...filters, category: val })}
                  options={categories.map((c) => ({
                    value: c,
                    label: c === 'All' ? 'All Disciplines' : c
                  }))}
                  size="sm"
                  className="w-full"
                />
              </div>

              {/* Availability Filter */}
              <div>
                <CustomSelect
                  label="Showroom Status"
                  value={filters.availability}
                  onChange={(val) => setFilters({ ...filters, availability: val })}
                  options={availabilities.map((a) => ({
                    value: a,
                    label: a === 'All' ? 'All Statuses' : a
                  }))}
                  size="sm"
                  className="w-full"
                />
              </div>


              {/* Price Ceiling */}
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1">
                  <span>Price Cap</span>
                  <span className="text-[#F5F3EF]">Up to {filters.priceRange[1].toLocaleString()} TND</span>
                </div>
                <input
                  type="range"
                  min="300000"
                  max="1000000"
                  step="25000"
                  value={filters.priceRange[1]}
                  onChange={(e) =>
                    setFilters({ ...filters, priceRange: [filters.priceRange[0], parseInt(e.target.value)] })
                  }
                  className="w-full h-1 bg-white/[0.1] rounded-lg appearance-none cursor-pointer accent-[#B49A75] mt-2"
                />
              </div>
            </div>

            {hasActiveFilters && (
              <div className="pt-2 flex items-center justify-between text-xs">
                <span className="text-[#929292] text-[11px]">Active filters applied</span>
                <button
                  onClick={resetFilters}
                  className="flex items-center gap-1.5 text-xs font-mono text-[#B49A75] hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All Filters</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Vehicle Catalog Grid */}
        {filteredVehicles.length === 0 ? (
          <div className="py-24 text-center border border-white/[0.08] bg-[#111111]/40 rounded-sm p-8">
            <h3 className="text-2xl font-serif text-[#F5F3EF] mb-2">No Vehicles Match Criteria</h3>
            <p className="text-xs text-[#929292] max-w-md mx-auto mb-6">
              No chassis found matching your current filter parameters. Try broadening your price ceiling or search terms.
            </p>
            <button
              onClick={resetFilters}
              className="px-6 py-2.5 bg-[#B49A75] text-[#090909] font-mono text-xs uppercase font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVehicles.map((car) => (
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
                    View Reveal <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

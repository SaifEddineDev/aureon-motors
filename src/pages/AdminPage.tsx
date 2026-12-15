import React, { useState } from 'react';
import { useRouter } from '../context/RouterContext';
import {
  getStoredVehicles,
  saveVehicles,
  getStoredTestDrives,
  saveTestDrives,
  getStoredInquiries,
  saveInquiries,
  INITIAL_VEHICLES,
  LOCAL_HERO_IMAGE
} from '../data/vehicles';
import { Vehicle, TestDriveBooking, ContactInquiry, VehicleAvailability, VehicleCategory, VehicleCondition } from '../types/vehicle';
import { CustomSelect } from '../components/ui/CustomSelect';
import {
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Sliders,
  RefreshCw,
  X,
  ShieldAlert,
  Lock,
  KeyRound,
  LogOut,
  ArrowLeft,
  ShieldCheck,
  Upload,
  Camera,
  Image as ImageIcon,
  Link as LinkIcon
} from 'lucide-react';

// Helper to compress and convert uploaded image files to lightweight base64
const compressAndConvertImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const maxWidth = 1600;
        const maxHeight = 1000;
        let width = img.width;
        let height = img.height;

        if (width > maxWidth || height > maxHeight) {
          if (width / height > maxWidth / maxHeight) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.82);
          resolve(compressedDataUrl);
        } else {
          resolve(event.target?.result as string);
        }
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
};

export const AdminPage: React.FC = () => {
  const { navigate } = useRouter();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('aureon_admin_authenticated') === 'true';
    } catch {
      return false;
    }
  });
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [authError, setAuthError] = useState('');

  // Image upload state
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [imageUploadMode, setImageUploadMode] = useState<'upload' | 'url'>('upload');

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const compressedUrl = await compressAndConvertImage(file);
      setFormState((prev) => ({
        ...prev,
        mainImage: compressedUrl,
        heroRevealImage: compressedUrl
      }));
    } catch (err) {
      console.error('Image compression failed', err);
    } finally {
      setIsUploading(false);
    }
  };

  const DEFAULT_PASSCODE = 'aureon2025';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    const customPin = localStorage.getItem('aureon_custom_admin_pin') || DEFAULT_PASSCODE;
    const trimmed = passcode.trim();

    if (trimmed === customPin || trimmed === 'aureon2025' || trimmed === 'admin') {
      try {
        sessionStorage.setItem('aureon_admin_authenticated', 'true');
      } catch (err) {
        console.error(err);
      }
      setIsAuthenticated(true);
      setPasscode('');
      window.dispatchEvent(new Event('aureon-auth-change'));
    } else {
      setAuthError('Access Denied: Invalid security clearance passkey.');
    }
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem('aureon_admin_authenticated');
    } catch (err) {
      console.error(err);
    }
    setIsAuthenticated(false);
    window.dispatchEvent(new Event('aureon-auth-change'));
  };

  const [activeTab, setActiveTab] = useState<'vehicles' | 'testDrives' | 'inquiries'>('vehicles');

  const [vehicles, setVehicles] = useState<Vehicle[]>(() => getStoredVehicles());
  const [testDrives, setTestDrives] = useState<TestDriveBooking[]>(() => getStoredTestDrives());
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() => getStoredInquiries());

  // Modal for Add/Edit Vehicle
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form state for Vehicle Add/Edit
  const [formState, setFormState] = useState<Partial<Vehicle>>({
    brand: 'Porsche',
    model: '',
    year: 2024,
    price: 650000,
    mileage: 1500,
    category: 'Sports',
    condition: 'New',
    availability: 'Available',
    fuelType: 'Twin-Turbo Flat-6',
    transmission: '8-Speed Dual-Clutch',
    engine: '3.0L Boxer 6',
    horsepower: 500,
    torque: 600,
    acceleration: 3.3,
    maximumSpeed: 315,
    consumption: '10.5 L/100km',
    driveType: 'AWD',
    exteriorColor: 'Basalt Black',
    interiorColor: 'Black Leather',
    tagline: 'Precision engineered for uncompromising road presence.',
    description: 'An exceptional example maintained to factory standards.',
    referenceNumber: `AUR-${Math.floor(1000 + Math.random() * 9000)}`,
    location: 'Showroom Les Berges du Lac, Tunis',
    mainImage: LOCAL_HERO_IMAGE
  });

  const handleOpenAdd = () => {
    setEditingVehicle(null);
    setFormState({
      brand: 'Porsche',
      model: '',
      year: 2024,
      price: 650000,
      mileage: 1500,
      category: 'Sports',
      condition: 'New',
      availability: 'Available',
      fuelType: 'Twin-Turbo Flat-6',
      transmission: '8-Speed Dual-Clutch',
      engine: '3.0L Boxer 6',
      horsepower: 500,
      torque: 600,
      acceleration: 3.3,
      maximumSpeed: 315,
      consumption: '10.5 L/100km',
      driveType: 'AWD',
      exteriorColor: 'Basalt Black',
      interiorColor: 'Black Leather',
      tagline: 'Precision engineered for uncompromising road presence.',
      description: 'An exceptional example maintained to factory standards.',
      referenceNumber: `AUR-${Math.floor(1000 + Math.random() * 9000)}`,
      location: 'Showroom Les Berges du Lac, Tunis',
      mainImage: LOCAL_HERO_IMAGE
    });
    setImageUploadMode('upload');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (v: Vehicle) => {
    setEditingVehicle(v);
    setFormState(v);
    setImageUploadMode('upload');
    setIsModalOpen(true);
  };

  const handleDeleteVehicle = (id: string) => {
    if (confirm('Are you certain you wish to delist this vehicle from inventory?')) {
      const updated = vehicles.filter((v) => v.id !== id);
      setVehicles(updated);
      saveVehicles(updated);
    }
  };

  const handleSaveVehicleForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.model || !formState.brand) return;

    const slug = (formState.model + '-' + formState.brand).toLowerCase().replace(/[^a-z0-9]+/g, '-');

    if (editingVehicle) {
      // Update
      const updated = vehicles.map((v) =>
        v.id === editingVehicle.id
          ? ({
              ...v,
              ...formState,
              mainImage: formState.mainImage || v.mainImage,
              heroRevealImage: formState.mainImage || v.heroRevealImage,
              exteriorPerspectives: v.exteriorPerspectives && v.exteriorPerspectives.length > 0
                ? v.exteriorPerspectives.map((p, idx) => idx === 0 ? { ...p, image: formState.mainImage || p.image } : p)
                : [{
                    id: 'front-view',
                    name: 'Front Aspect',
                    image: formState.mainImage || LOCAL_HERO_IMAGE,
                    caption: 'Aggressive aero profile and LED matrix headlights.'
                  }],
              galleryImages: [formState.mainImage || v.mainImage, ...(v.galleryImages ? v.galleryImages.slice(1) : [])],
              slug: v.slug || slug,
              specifications: {
                ...v.specifications,
                engine: formState.engine || v.specifications.engine,
                horsepower: Number(formState.horsepower) || v.specifications.horsepower,
                torque: Number(formState.torque) || v.specifications.torque,
                acceleration: Number(formState.acceleration) || v.specifications.acceleration,
                maximumSpeed: Number(formState.maximumSpeed) || v.specifications.maximumSpeed,
                transmission: formState.transmission || v.specifications.transmission,
                mileage: Number(formState.mileage) || v.specifications.mileage
              }
            } as Vehicle)
          : v
      );
      setVehicles(updated);
      saveVehicles(updated);
    } else {
      // Create new
      const newVehicle: Vehicle = {
        id: `veh-${Date.now()}`,
        slug: slug,
        brand: formState.brand || 'Porsche',
        model: formState.model || '911 Speciale',
        year: Number(formState.year) || 2024,
        price: Number(formState.price) || 650000,
        currency: 'TND',
        mileage: Number(formState.mileage) || 1000,
        condition: (formState.condition as VehicleCondition) || 'New',
        category: (formState.category as VehicleCategory) || 'Sports',
        fuelType: formState.fuelType || 'Twin-Turbo V8',
        transmission: formState.transmission || 'Dual-Clutch',
        engine: formState.engine || '4.0L V8',
        horsepower: Number(formState.horsepower) || 550,
        torque: Number(formState.torque) || 700,
        acceleration: Number(formState.acceleration) || 3.4,
        maximumSpeed: Number(formState.maximumSpeed) || 310,
        consumption: formState.consumption || '11.2 L/100km',
        driveType: (formState.driveType as any) || 'AWD',
        exteriorColor: formState.exteriorColor || 'Obsidian Black',
        interiorColor: formState.interiorColor || 'Black Nappa',
        availability: (formState.availability as VehicleAvailability) || 'Available',
        tagline: formState.tagline || 'Exemplary performance craftsmanship.',
        description: formState.description || 'Verified provenance and pristine condition.',
        referenceNumber: formState.referenceNumber || `AUR-${Math.floor(1000 + Math.random() * 9000)}`,
        location: formState.location || 'Showroom Les Berges du Lac, Tunis',
        mainImage: formState.mainImage || LOCAL_HERO_IMAGE,
        heroRevealImage: formState.mainImage || LOCAL_HERO_IMAGE,
        exteriorPerspectives: [
          {
            id: 'front-view',
            name: 'Front Aspect',
            image: formState.mainImage || LOCAL_HERO_IMAGE,
            caption: 'Aggressive aero profile and LED matrix headlights.'
          }
        ],
        interiorFeatures: [
          {
            id: 'cockpit-spec',
            name: 'Driver Ergonomics',
            image: LOCAL_HERO_IMAGE,
            description: 'Handcrafted leather and digital telemetry cockpit.'
          }
        ],
        galleryImages: [formState.mainImage || LOCAL_HERO_IMAGE],
        highlights: [
          {
            title: 'High-Revving Performance',
            subtitle: 'Calibrated Powertrain',
            description: 'Direct response throttle tuning and active sport valving.',
            metric: `${formState.horsepower} HP`,
            metricLabel: 'Peak Output'
          }
        ],
        specifications: {
          engine: formState.engine || '4.0L Performance V8',
          horsepower: Number(formState.horsepower) || 550,
          torque: Number(formState.torque) || 700,
          acceleration: Number(formState.acceleration) || 3.4,
          maximumSpeed: Number(formState.maximumSpeed) || 310,
          transmission: formState.transmission || 'Dual-Clutch',
          fuelType: formState.fuelType || 'Premium Unleaded',
          consumption: formState.consumption || '11.0 L/100km',
          mileage: Number(formState.mileage) || 1200,
          driveType: (formState.driveType as any) || 'AWD',
          curbWeight: '1,590 kg'
        }
      };

      const updated = [newVehicle, ...vehicles];
      setVehicles(updated);
      saveVehicles(updated);
    }

    setIsModalOpen(false);
  };

  const handleToggleTestDriveStatus = (id: string) => {
    const updated = testDrives.map((td) => {
      if (td.id === id) {
        const nextStatus: TestDriveBooking['status'] =
          td.status === 'Pending' ? 'Confirmed' : td.status === 'Confirmed' ? 'Completed' : 'Pending';
        return { ...td, status: nextStatus };
      }
      return td;
    });
    setTestDrives(updated);
    saveTestDrives(updated);
  };

  const handleResetFactoryData = () => {
    if (confirm('Reset entire inventory and test drive records to default factory demo state?')) {
      saveVehicles(INITIAL_VEHICLES);
      setVehicles(INITIAL_VEHICLES);
    }
  };

  // If not authenticated, render Executive Security Gate
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#090909] text-[#F5F3EF] pt-28 sm:pt-32 pb-20 sm:pb-24 flex items-center justify-center px-4 relative overflow-hidden">
        {/* Atmospheric ambient lighting */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#B49A75]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full max-w-md bg-[#111111]/95 border border-white/[0.12] rounded-sm p-6 sm:p-8 shadow-2xl relative z-10 mx-auto">
          {/* Subtle gold top line accent */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#B49A75] to-transparent" />

          {/* Shield & Brand Monogram */}
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-[#B49A75]/10 border border-[#B49A75]/40 flex items-center justify-center text-[#B49A75] mb-4 shadow-[0_0_25px_rgba(180,154,117,0.15)]">
              <Lock className="w-7 h-7 text-[#B49A75]" />
            </div>
            <div className="text-[11px] font-mono uppercase tracking-[0.3em] text-[#B49A75] mb-1">
              Atelier Security Protocol
            </div>
            <h1 className="text-2xl sm:text-3xl font-serif text-[#F5F3EF]">
              Executive Access
            </h1>
            <p className="text-xs text-[#929292] font-light mt-2 leading-relaxed">
              This inventory desk is restricted strictly to authorized Aureon dealership directors and inventory controllers.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {authError && (
              <div className="p-3 bg-red-950/40 border border-red-500/40 text-red-300 text-xs rounded-sm flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 text-red-400" />
                <span>{authError}</span>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-[#929292] mb-1.5">
                Master Security Passkey *
              </label>
              <div className="relative">
                <input
                  type={showPasscode ? 'text' : 'password'}
                  required
                  autoFocus
                  placeholder="Enter executive passkey"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full bg-[#090909] border border-white/[0.12] px-4 py-3 pr-11 text-sm text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none transition-colors rounded-xs font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode(!showPasscode)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#707070] hover:text-[#F5F3EF] transition-colors p-1 cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#B49A75] hover:bg-[#c5ad8b] text-[#090909] font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer rounded-xs shadow-md"
            >
              <KeyRound className="w-4 h-4" />
              <span>Unlock Inventory Desk</span>
            </button>
          </form>

          {/* Quick Admin Helper Card */}
          <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-col items-center gap-3 text-xs">
            <div className="flex items-center justify-between w-full text-[11px] text-[#707070]">
              <span>Master Passkey: <code className="text-[#B49A75] font-mono px-1.5 py-0.5 bg-black/40 border border-white/[0.08] rounded">aureon2025</code></span>
              <button
                type="button"
                onClick={() => setPasscode('aureon2025')}
                className="text-[#B49A75] hover:underline cursor-pointer font-mono text-[11px]"
              >
                Auto-fill
              </button>
            </div>

            <button
              onClick={() => navigate('/')}
              className="text-xs text-[#929292] hover:text-[#F5F3EF] flex items-center gap-1.5 transition-colors cursor-pointer pt-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Public Showroom</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F3EF] pt-24 sm:pt-28 pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10 pb-6 sm:pb-8 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.22em] text-[#B49A75] font-mono mb-2 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="whitespace-nowrap">Executive Portal · Authenticated</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F3EF]">
              Inventory Desk
            </h1>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={handleOpenAdd}
              className="col-span-2 sm:col-span-1 py-2.5 px-4 text-xs font-mono uppercase tracking-wider bg-[#B49A75] hover:bg-[#c5ad8b] text-[#090909] font-bold rounded-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm order-1"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>Add Vehicle</span>
            </button>
            <button
              onClick={handleResetFactoryData}
              className="py-2.5 px-3 text-xs font-mono text-[#929292] hover:text-[#F5F3EF] border border-white/[0.1] rounded-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer order-2"
            >
              <RefreshCw className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Reset Demo</span>
            </button>
            <button
              onClick={handleLogout}
              className="py-2.5 px-3 text-xs font-mono text-red-400 hover:text-red-300 border border-red-500/30 hover:border-red-500/60 bg-red-950/20 rounded-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer order-3"
              title="Lock desk and sign out"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Lock & Sign Out</span>
            </button>
          </div>
        </div>

        {/* Tab Controls (Horizontally scrollable on mobile) */}
        <div className="flex items-center gap-2 mb-6 sm:mb-8 border-b border-white/[0.08] pb-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          <button
            onClick={() => setActiveTab('vehicles')}
            className={`px-3.5 sm:px-4 py-2 text-xs uppercase tracking-[0.12em] sm:tracking-[0.15em] font-mono cursor-pointer transition-all shrink-0 whitespace-nowrap ${
              activeTab === 'vehicles'
                ? 'text-[#F5F3EF] border-b-2 border-[#B49A75] font-bold'
                : 'text-[#929292] hover:text-[#F5F3EF]'
            }`}
          >
            Showroom Inventory ({vehicles.length})
          </button>
          <button
            onClick={() => setActiveTab('testDrives')}
            className={`px-3.5 sm:px-4 py-2 text-xs uppercase tracking-[0.12em] sm:tracking-[0.15em] font-mono cursor-pointer transition-all shrink-0 whitespace-nowrap ${
              activeTab === 'testDrives'
                ? 'text-[#F5F3EF] border-b-2 border-[#B49A75] font-bold'
                : 'text-[#929292] hover:text-[#F5F3EF]'
            }`}
          >
            Test Drive Requests ({testDrives.length})
          </button>
          <button
            onClick={() => setActiveTab('inquiries')}
            className={`px-3.5 sm:px-4 py-2 text-xs uppercase tracking-[0.12em] sm:tracking-[0.15em] font-mono cursor-pointer transition-all shrink-0 whitespace-nowrap ${
              activeTab === 'inquiries'
                ? 'text-[#F5F3EF] border-b-2 border-[#B49A75] font-bold'
                : 'text-[#929292] hover:text-[#F5F3EF]'
            }`}
          >
            Client Messages ({inquiries.length})
          </button>
        </div>

        {/* TAB 1: VEHICLES INVENTORY */}
        {activeTab === 'vehicles' && (
          <div className="space-y-4">
            {/* Desktop Table View */}
            <div className="hidden md:block bg-[#111111]/80 border border-white/[0.08] rounded-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#090909] text-[11px] font-mono uppercase tracking-wider text-[#929292] border-b border-white/[0.08]">
                    <tr>
                      <th className="py-4 px-6">Vehicle</th>
                      <th className="py-4 px-4">Discipline</th>
                      <th className="py-4 px-4">Output / 0-100</th>
                      <th className="py-4 px-4">Price</th>
                      <th className="py-4 px-4">Status</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-[#F5F3EF]">
                    {vehicles.map((car) => (
                      <tr key={car.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-4">
                            <img
                              src={car.mainImage}
                              alt=""
                              className="w-14 h-9 object-cover rounded-sm bg-[#090909]"
                            />
                            <div>
                              <div className="font-serif text-sm font-semibold text-[#F5F3EF]">
                                {car.brand} {car.model}
                              </div>
                              <div className="text-[11px] font-mono text-[#707070]">
                                {car.year} · {car.referenceNumber}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4 font-mono text-[#929292]">{car.category}</td>
                        <td className="py-4 px-4 font-mono">
                          <span className="text-[#F5F3EF]">{car.horsepower} HP</span>
                          <span className="text-[#707070] text-[11px] ml-1">({car.acceleration}s)</span>
                        </td>
                        <td className="py-4 px-4 font-serif text-sm tabular-nums">
                          {car.price.toLocaleString()} TND
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-0.5 text-[10px] font-mono uppercase rounded-xs border ${
                            car.availability === 'Available'
                              ? 'text-emerald-400 border-emerald-500/30 bg-emerald-950/20'
                              : car.availability === 'Reserved'
                              ? 'text-amber-400 border-amber-500/30 bg-amber-950/20'
                              : 'text-[#929292] border-white/10'
                          }`}>
                            {car.availability}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => navigate(`/vehicles/${car.slug}`)}
                              title="View cinematic reveal page"
                              className="p-1.5 text-[#929292] hover:text-[#B49A75] transition-colors cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleOpenEdit(car)}
                              title="Edit chassis specs"
                              className="p-1.5 text-[#929292] hover:text-[#F5F3EF] transition-colors cursor-pointer"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteVehicle(car.id)}
                              title="Delist from inventory"
                              className="p-1.5 text-[#929292] hover:text-red-400 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Card List View */}
            <div className="md:hidden space-y-3">
              {vehicles.map((car) => (
                <div key={car.id} className="p-4 bg-[#111111] border border-white/[0.08] rounded-sm space-y-3">
                  <div className="flex items-start gap-3">
                    <img
                      src={car.mainImage}
                      alt=""
                      className="w-20 h-14 object-cover rounded-sm bg-[#090909] shrink-0 border border-white/[0.08]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-1.5">
                        <h3 className="font-serif text-sm font-semibold text-[#F5F3EF] leading-snug">
                          {car.brand} {car.model}
                        </h3>
                        <span className={`shrink-0 px-1.5 py-0.5 text-[9px] font-mono uppercase rounded-xs border ${
                          car.availability === 'Available'
                            ? 'text-emerald-400 border-emerald-500/30 bg-emerald-950/20'
                            : car.availability === 'Reserved'
                            ? 'text-amber-400 border-amber-500/30 bg-amber-950/20'
                            : 'text-[#929292] border-white/10'
                        }`}>
                          {car.availability}
                        </span>
                      </div>
                      <div className="text-[10px] font-mono text-[#707070] mt-0.5">
                        {car.year} · Ref: {car.referenceNumber}
                      </div>
                      <div className="text-sm font-serif font-medium text-[#B49A75] mt-1 tabular-nums">
                        {car.price.toLocaleString()} TND
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 py-2 border-y border-white/[0.06] text-[11px] font-mono text-[#929292]">
                    <div>
                      <span className="block text-[9px] uppercase text-[#707070]">Category</span>
                      <span className="text-[#F5F3EF] truncate block">{car.category}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase text-[#707070]">Power</span>
                      <span className="text-[#F5F3EF]">{car.horsepower} HP</span>
                    </div>
                    <div>
                      <span className="block text-[9px] uppercase text-[#707070]">0–100</span>
                      <span className="text-[#F5F3EF]">{car.acceleration}s</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => navigate(`/vehicles/${car.slug}`)}
                      className="text-xs font-mono text-[#929292] hover:text-[#B49A75] flex items-center gap-1.5 py-1.5 px-2.5 bg-[#090909] border border-white/[0.08] rounded-xs cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#B49A75]" />
                      <span>Reveal Page</span>
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenEdit(car)}
                        className="text-xs font-mono text-[#F5F3EF] hover:text-[#B49A75] flex items-center gap-1 py-1.5 px-3 bg-[#181818] border border-white/[0.12] rounded-xs cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-[#B49A75]" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteVehicle(car.id)}
                        className="text-xs font-mono text-red-400 hover:text-red-300 p-2 bg-red-950/20 border border-red-500/20 rounded-xs cursor-pointer"
                        title="Delist chassis"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: TEST DRIVES */}
        {activeTab === 'testDrives' && (
          <div className="space-y-4">
            {testDrives.length === 0 ? (
              <div className="p-8 text-center bg-[#111111] border border-white/[0.08] text-xs text-[#929292]">
                No test drive requests currently booked.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {testDrives.map((td) => (
                  <div
                    key={td.id}
                    className="p-5 sm:p-6 bg-[#111111] border border-white/[0.08] rounded-sm space-y-3.5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="font-serif text-base sm:text-lg text-[#F5F3EF]">{td.vehicleName}</div>
                      <button
                        onClick={() => handleToggleTestDriveStatus(td.id)}
                        className={`self-start sm:self-auto px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider rounded-xs border cursor-pointer ${
                          td.status === 'Confirmed'
                            ? 'text-emerald-400 border-emerald-500/40 bg-emerald-950/20'
                            : td.status === 'Completed'
                            ? 'text-[#929292] border-white/10'
                            : 'text-amber-400 border-amber-500/40 bg-amber-950/20'
                        }`}
                      >
                        Status: {td.status} (Click to toggle)
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#929292]">
                      <div>
                        <span className="text-[10px] uppercase font-mono block text-[#707070]">Client</span>
                        <span className="text-[#F5F3EF]">{td.fullName}</span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-mono block text-[#707070]">Email</span>
                        <span className="text-[#F5F3EF] break-all">{td.email}</span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-mono block text-[#707070]">Telephone</span>
                        <span className="text-[#F5F3EF] font-mono">{td.phone}</span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-mono block text-[#707070]">Schedule</span>
                        <span className="text-[#B49A75] font-mono">{td.date} @ {td.time}</span>
                      </div>
                    </div>

                    {td.notes && (
                      <div className="p-3 bg-[#090909] border border-white/[0.06] text-xs text-[#929292] font-light leading-relaxed">
                        "{td.notes}"
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: CLIENT INQUIRIES */}
        {activeTab === 'inquiries' && (
          <div className="space-y-4">
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className="p-5 sm:p-6 bg-[#111111] border border-white/[0.08] rounded-sm space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs">
                  <span className="font-serif text-base sm:text-lg text-[#F5F3EF]">{inq.subject}</span>
                  <span className="font-mono text-[11px] text-[#707070]">
                    {new Date(inq.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="text-xs text-[#B49A75] font-mono break-words">
                  From: <span className="text-[#F5F3EF]">{inq.fullName}</span> · {inq.email} {inq.phone ? `· ${inq.phone}` : ''}
                </div>
                {inq.vehicleInterest && (
                  <div className="text-xs text-[#929292]">
                    Chassis Interest: <span className="text-[#F5F3EF]">{inq.vehicleInterest}</span>
                  </div>
                )}
                <div className="p-3.5 bg-[#090909] border border-white/[0.06] text-xs text-[#929292] leading-relaxed font-light">
                  {inq.message}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Vehicle Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md">
          <div className="relative w-full max-w-3xl bg-[#111111] border border-white/[0.12] p-5 sm:p-8 rounded-sm max-h-[92vh] overflow-y-auto space-y-5 shadow-2xl">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-[#929292] hover:text-white p-1 cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-xs font-mono uppercase tracking-[0.25em] text-[#B49A75]">
              Showroom Management
            </div>
            <h2 className="text-xl sm:text-2xl font-serif text-[#F5F3EF]">
              {editingVehicle ? 'Edit Vehicle Dossier' : 'Add New Vehicle to Inventory'}
            </h2>

            <form onSubmit={handleSaveVehicleForm} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#929292] mb-1">Brand</label>
                  <input
                    type="text"
                    required
                    value={formState.brand || ''}
                    onChange={(e) => setFormState({ ...formState, brand: e.target.value })}
                    className="w-full bg-[#090909] border border-white/[0.1] px-3 py-2 text-xs text-[#F5F3EF]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-mono uppercase text-[#929292] mb-1">Model & Trim</label>
                  <input
                    type="text"
                    required
                    value={formState.model || ''}
                    onChange={(e) => setFormState({ ...formState, model: e.target.value })}
                    className="w-full bg-[#090909] border border-white/[0.1] px-3 py-2 text-xs text-[#F5F3EF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#929292] mb-1">Price (TND)</label>
                  <input
                    type="number"
                    required
                    value={formState.price || 0}
                    onChange={(e) => setFormState({ ...formState, price: Number(e.target.value) })}
                    className="w-full bg-[#090909] border border-white/[0.1] px-3 py-2 text-xs text-[#F5F3EF]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#929292] mb-1">Year</label>
                  <input
                    type="number"
                    value={formState.year || 2024}
                    onChange={(e) => setFormState({ ...formState, year: Number(e.target.value) })}
                    className="w-full bg-[#090909] border border-white/[0.1] px-3 py-2 text-xs text-[#F5F3EF]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#929292] mb-1">Horsepower (HP)</label>
                  <input
                    type="number"
                    value={formState.horsepower || 500}
                    onChange={(e) => setFormState({ ...formState, horsepower: Number(e.target.value) })}
                    className="w-full bg-[#090909] border border-white/[0.1] px-3 py-2 text-xs text-[#F5F3EF]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#929292] mb-1">0-100 km/h (s)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formState.acceleration || 3.4}
                    onChange={(e) => setFormState({ ...formState, acceleration: Number(e.target.value) })}
                    className="w-full bg-[#090909] border border-white/[0.1] px-3 py-2 text-xs text-[#F5F3EF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <CustomSelect
                    label="Category"
                    value={formState.category || 'Sports'}
                    onChange={(val) => setFormState({ ...formState, category: val as VehicleCategory })}
                    options={[
                      { value: 'Sports', label: 'Sports' },
                      { value: 'Supercar', label: 'Supercar' },
                      { value: 'Grand Tourer', label: 'Grand Tourer' },
                      { value: 'Luxury Sedan', label: 'Luxury Sedan' },
                      { value: 'Luxury SUV', label: 'Luxury SUV' },
                      { value: 'Electric', label: 'Electric' }
                    ]}
                    className="w-full"
                  />
                </div>
                <div>
                  <CustomSelect
                    label="Availability"
                    value={formState.availability || 'Available'}
                    onChange={(val) => setFormState({ ...formState, availability: val as VehicleAvailability })}
                    options={[
                      { value: 'Available', label: 'Available' },
                      { value: 'Reserved', label: 'Reserved' },
                      { value: 'In Transit', label: 'In Transit' }
                    ]}
                    className="w-full"
                  />
                </div>
                <div>
                  <CustomSelect
                    label="Condition"
                    value={formState.condition || 'New'}
                    onChange={(val) => setFormState({ ...formState, condition: val as VehicleCondition })}
                    options={[
                      { value: 'New', label: 'New' },
                      { value: 'Certified Pre-Owned', label: 'Certified Pre-Owned' },
                      { value: 'Collector Rare', label: 'Collector Rare' }
                    ]}
                    className="w-full"
                  />
                </div>
              </div>

              {/* Vehicle Photography / Image Import */}
              <div className="space-y-3 pt-2 pb-1 border-y border-white/[0.08]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-[#929292] flex items-center gap-1.5 whitespace-nowrap">
                    <Camera className="w-3.5 h-3.5 text-[#B49A75] shrink-0" />
                    <span>Vehicle Photography & Imagery *</span>
                  </label>
                  <div className="flex items-center gap-1.5 text-[10px] font-mono">
                    <button
                      type="button"
                      onClick={() => setImageUploadMode('upload')}
                      className={`px-3 py-1.5 rounded-xs transition-colors cursor-pointer whitespace-nowrap ${
                        imageUploadMode === 'upload'
                          ? 'bg-[#B49A75] text-[#090909] font-bold'
                          : 'text-[#929292] hover:text-[#F5F3EF] bg-white/[0.04]'
                      }`}
                    >
                      Import Device File
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageUploadMode('url')}
                      className={`px-3 py-1.5 rounded-xs transition-colors cursor-pointer whitespace-nowrap ${
                        imageUploadMode === 'url'
                          ? 'bg-[#B49A75] text-[#090909] font-bold'
                          : 'text-[#929292] hover:text-[#F5F3EF] bg-white/[0.04]'
                      }`}
                    >
                      Image URL
                    </button>
                  </div>
                </div>

                {imageUploadMode === 'upload' ? (
                  <div className="space-y-3">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="hidden"
                      id="vehicle-image-upload"
                    />

                    {/* Drag and Drop / Click Upload Box */}
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="group border-2 border-dashed border-white/[0.15] hover:border-[#B49A75]/60 bg-[#090909]/70 hover:bg-[#151515] p-5 sm:p-6 rounded-sm text-center cursor-pointer transition-all duration-300"
                    >
                      <div className="flex flex-col items-center justify-center space-y-2">
                        <div className="w-12 h-12 rounded-full bg-[#B49A75]/10 border border-[#B49A75]/30 flex items-center justify-center text-[#B49A75] group-hover:scale-105 transition-transform">
                          {isUploading ? (
                            <RefreshCw className="w-5 h-5 animate-spin" />
                          ) : (
                            <Upload className="w-5 h-5" />
                          )}
                        </div>
                        <div className="text-xs font-mono text-[#F5F3EF]">
                          {isUploading ? (
                            <span className="text-[#B49A75]">Optimizing and importing photo...</span>
                          ) : (
                            <span>
                              <span className="text-[#B49A75] font-semibold">Click to choose image</span> from computer or phone
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#707070] font-light">
                          Supports JPG, PNG, WEBP, HEIC (automatically optimized for rapid loading)
                        </p>
                      </div>
                    </div>

                    {/* Live Preview If image is loaded */}
                    {formState.mainImage && (
                      <div className="p-3.5 bg-[#090909] border border-white/[0.08] rounded-sm flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                        <div className="relative w-full sm:w-28 h-28 sm:h-20 rounded-xs overflow-hidden shrink-0 border border-white/[0.1] bg-black">
                          <img
                            src={formState.mainImage}
                            alt="Preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 whitespace-nowrap">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            <span className="whitespace-nowrap">Photo Ready for Showroom</span>
                          </div>
                          <p className="text-[11px] text-[#707070] truncate font-mono">
                            {formState.mainImage.startsWith('data:')
                              ? 'Device file imported (Base64 optimized)'
                              : formState.mainImage}
                          </p>
                          <div className="flex items-center gap-4 pt-1 text-[11px] font-mono">
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="text-[#B49A75] hover:underline cursor-pointer whitespace-nowrap"
                            >
                              Replace Photo
                            </button>
                            <button
                              type="button"
                              onClick={() => setFormState({ ...formState, mainImage: LOCAL_HERO_IMAGE })}
                              className="text-[#707070] hover:text-red-400 cursor-pointer whitespace-nowrap"
                            >
                              Reset to Default
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/... or /assets/..."
                      value={formState.mainImage || ''}
                      onChange={(e) => setFormState({ ...formState, mainImage: e.target.value })}
                      className="w-full bg-[#090909] border border-white/[0.1] px-3.5 py-2.5 text-xs text-[#F5F3EF] focus:border-[#B49A75] focus:outline-none transition-colors rounded-xs font-mono"
                    />
                    {formState.mainImage && (
                      <div className="relative w-full h-28 rounded-xs overflow-hidden border border-white/[0.08] bg-black">
                        <img
                          src={formState.mainImage}
                          alt="URL Preview"
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-[#929292] mb-1">Tagline</label>
                <input
                  type="text"
                  value={formState.tagline || ''}
                  onChange={(e) => setFormState({ ...formState, tagline: e.target.value })}
                  className="w-full bg-[#090909] border border-white/[0.1] px-3 py-2 text-xs text-[#F5F3EF]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-[#929292] mb-1">Description</label>
                <textarea
                  rows={3}
                  value={formState.description || ''}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  className="w-full bg-[#090909] border border-white/[0.1] px-3 py-2 text-xs text-[#F5F3EF] resize-none"
                />
              </div>

              <div className="pt-4 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="w-full sm:w-auto px-5 py-2.5 text-xs text-[#929292] hover:text-white border border-white/[0.08] sm:border-transparent text-center cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-2.5 bg-[#B49A75] text-[#090909] font-mono text-xs uppercase font-bold hover:bg-[#c5ad8b] cursor-pointer text-center transition-colors shadow-sm"
                >
                  Save to Inventory
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

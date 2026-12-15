export type VehicleCategory = 'Sports' | 'Supercar' | 'Grand Tourer' | 'Luxury Sedan' | 'Luxury SUV' | 'Electric';
export type VehicleCondition = 'New' | 'Certified Pre-Owned' | 'Collector Rare';
export type VehicleAvailability = 'Available' | 'Reserved' | 'In Transit';

export interface VehicleHighlightItem {
  title: string;
  subtitle: string;
  description: string;
  metric?: string;
  metricLabel?: string;
}

export interface VehicleSpecifications {
  engine: string;
  horsepower: number; // hp
  torque: number; // Nm
  acceleration: number; // 0-100 km/h in seconds
  maximumSpeed: number; // km/h
  transmission: string;
  fuelType: string;
  consumption: string; // e.g. "10.4 L/100km" or "21.2 kWh/100km"
  mileage: number; // km
  driveType: 'AWD' | 'RWD' | 'FWD' | 'Quattro' | '4MATIC';
  curbWeight: string; // e.g. "1,535 kg"
  displacement?: string; // e.g. "2,981 cc"
}

export interface ExteriorPerspective {
  id: string;
  name: string;
  image: string;
  caption: string;
}

export interface InteriorFeature {
  id: string;
  name: string;
  image: string;
  description: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  trim?: string;
  year: number;
  price: number;
  currency: string;
  mileage: number;
  condition: VehicleCondition;
  category: VehicleCategory;
  fuelType: string;
  transmission: string;
  engine: string;
  horsepower: number;
  torque: number;
  acceleration: number;
  maximumSpeed: number;
  consumption: string;
  driveType: 'AWD' | 'RWD' | 'FWD' | 'Quattro' | '4MATIC';
  exteriorColor: string;
  interiorColor: string;
  availability: VehicleAvailability;
  tagline: string;
  description: string;
  referenceNumber: string;
  location: string;
  
  // Media Assets
  mainImage: string;
  heroRevealImage?: string;
  exteriorPerspectives: ExteriorPerspective[];
  interiorFeatures: InteriorFeature[];
  galleryImages: string[];
  
  // 3D Automotive Experience Configuration
  has3D?: boolean;
  model3D?: string;
  scale3D?: number;
  cameraPosition?: [number, number, number];
  targetPosition?: [number, number, number];
  defaultColor?: string;
  availableColors?: Array<{
    id: string;
    name: string;
    hex: string;
    roughness: number;
    metalness: number;
    clearcoat: number;
  }>;
  availableWheelFinishes?: Array<{
    id: string;
    name: string;
    color: string;
    metalness: number;
    roughness: number;
  }>;
  hotspots3D?: Array<{
    id: string;
    name: string;
    position: [number, number, number];
    title: string;
    description: string;
    cameraTarget?: [number, number, number];
  }>;
  
  // Editorial Highlights
  highlights: VehicleHighlightItem[];
  
  // Complete Specs
  specifications: VehicleSpecifications;
}

export interface TestDriveBooking {
  id: string;
  vehicleId: string;
  vehicleName: string;
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  location: string;
  driverLicenseNumber?: string;
  notes?: string;
  createdAt: string;
  status: 'Pending' | 'Confirmed' | 'Completed';
}

export interface ContactInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  vehicleInterest?: string;
  createdAt: string;
  status: 'New' | 'Replied' | 'Archived';
}

export interface FilterState {
  searchQuery: string;
  brand: string;
  category: string;
  priceRange: [number, number];
  yearRange: [number, number];
  fuelType: string;
  transmission: string;
  availability: string;
  sortBy: 'price-asc' | 'price-desc' | 'year-desc' | 'power-desc' | 'mileage-asc';
}

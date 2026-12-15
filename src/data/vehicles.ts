import { Vehicle, TestDriveBooking, ContactInquiry } from '../types/vehicle';

// Import local images so Vite bundles them with deployment-safe URLs.
import localHeroImage from '../assets/images/hero_automotive_reveal_1794058140677.jpg';
import localCockpitImage from '../assets/images/car_cockpit_luxury_1794058139918.jpg';
import localProfileImage from '../assets/images/car_amg_gt_profile_1794058141342.jpg';
import localWheelImage from '../assets/images/car_m4_detail_wheel_1794058140567.jpg';

export const LOCAL_HERO_IMAGE = localHeroImage;
export const LOCAL_COCKPIT_IMAGE = localCockpitImage;
export const LOCAL_PROFILE_IMAGE = localProfileImage;
export const LOCAL_WHEEL_IMAGE = localWheelImage;

export const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'porsche-911-carrera',
    slug: 'porsche-911-carrera',
    brand: 'Porsche',
    model: '911 Carrera GTS',
    trim: 'Lightweight Design Package',
    year: 2024,
    price: 635000,
    currency: 'TND',
    mileage: 1850,
    condition: 'New',
    category: 'Sports',
    fuelType: 'Twin-Turbo Flat-6',
    transmission: '8-Speed PDK Dual-Clutch',
    engine: '3.0-Liter Twin-Turbocharged Boxer 6',
    horsepower: 480,
    torque: 570,
    acceleration: 3.4,
    maximumSpeed: 311,
    consumption: '10.7 L/100km',
    driveType: 'RWD',
    exteriorColor: 'Agate Grey Metallic',
    interiorColor: 'Race-Tex with Carmine Red Stitching',
    availability: 'Available',
    tagline: 'The timeless silhouette. Honed for pure mechanical balance.',
    description: 'An icon stripped of excess. The 911 Carrera GTS unites racetrack calibration with daily grand-touring serenity. Featuring rear-axle steering, lowered PASM sports suspension, and a sports exhaust engineered to evoke raw acoustic resonance.',
    referenceNumber: 'AUR-911-8842',
    location: 'Showroom Les Berges du Lac, Tunis',
    mainImage: LOCAL_HERO_IMAGE,
    heroRevealImage: LOCAL_HERO_IMAGE,
    exteriorPerspectives: [
      {
        id: 'front-reveal',
        name: 'Front Aspect & Matrix LEDs',
        image: LOCAL_HERO_IMAGE,
        caption: 'Darkened HD-Matrix LED headlights with four-point signature daytime running lights.'
      },
      {
        id: 'profile',
        name: 'Side Aerodynamic Profile',
        image: LOCAL_PROFILE_IMAGE,
        caption: 'Classic teardrop roofline with 10mm lowered sports chassis and active aerodynamic slats.'
      },
      {
        id: 'wheels',
        name: 'Center-Lock Forged Wheels',
        image: LOCAL_WHEEL_IMAGE,
        caption: '20/21-inch Turbo S center-lock wheels in satin black with carbon-ceramic braking package.'
      },
      {
        id: 'cockpit',
        name: 'Acoustic Driver Cockpit',
        image: LOCAL_COCKPIT_IMAGE,
        caption: 'GT sports steering wheel in Race-Tex with rotary mode switch and carbon bucket seating.'
      }
    ],
    interiorFeatures: [
      {
        id: 'cockpit-main',
        name: 'Driver-Centric Architecture',
        image: LOCAL_COCKPIT_IMAGE,
        description: 'Analog tachometer flanked by two high-resolution 7-inch displays providing essential telemetry at a glance.'
      },
      {
        id: 'materials',
        name: 'Race-Tex & Matte Carbon',
        image: LOCAL_COCKPIT_IMAGE,
        description: 'Microfiber surfaces reduce cabin glare and provide supreme tactile grip during aggressive lateral cornering.'
      }
    ],
    galleryImages: [
      LOCAL_HERO_IMAGE,
      LOCAL_PROFILE_IMAGE,
      LOCAL_COCKPIT_IMAGE,
      LOCAL_WHEEL_IMAGE
    ],
    highlights: [
      {
        title: 'Chassis Dynamics',
        subtitle: 'Rear-Axle Steering',
        description: 'Virtual wheelbase shortening at low speeds for agility, virtual lengthening at high speeds for unwavering stability.',
        metric: '3.4s',
        metricLabel: '0–100 km/h'
      },
      {
        title: 'Powertrain Calibration',
        subtitle: 'Bi-Turbo Boxer Performance',
        description: 'Symmetrical twin turbochargers provide immediate boost threshold with minimal rotational inertia.',
        metric: '480 HP',
        metricLabel: 'Peak Output'
      },
      {
        title: 'Acoustic Signature',
        subtitle: 'Active Sports Exhaust',
        description: 'Dual central tailpipes in high-gloss black tuned specifically to preserve the unmistakable flat-six crescendo.',
        metric: '311 km/h',
        metricLabel: 'Top Track Speed'
      }
    ],
    specifications: {
      engine: '3.0L Twin-Turbocharged Flat-6',
      horsepower: 480,
      torque: 570,
      acceleration: 3.4,
      maximumSpeed: 311,
      transmission: '8-Speed Porsche Doppelkupplung (PDK)',
      fuelType: 'Premium Unleaded 98 RON',
      consumption: '10.7 L / 100 km',
      mileage: 1850,
      driveType: 'RWD',
      curbWeight: '1,545 kg',
      displacement: '2,981 cc'
    }
  },
  {
    id: 'mercedes-amg-gt',
    slug: 'mercedes-amg-gt',
    brand: 'Mercedes-Benz',
    model: 'AMG GT 63 S Coupe',
    trim: '4MATIC+ Edition 1',
    year: 2024,
    price: 720000,
    currency: 'TND',
    mileage: 2400,
    condition: 'New',
    category: 'Supercar',
    fuelType: 'Handcrafted V8 Bi-Turbo',
    transmission: 'AMG SPEEDSHIFT MCT 9G',
    engine: '4.0-Liter V8 Bi-Turbo Handcrafted by AMG',
    horsepower: 585,
    torque: 800,
    acceleration: 3.2,
    maximumSpeed: 315,
    consumption: '14.1 L/100km',
    driveType: '4MATIC',
    exteriorColor: 'Obsidian Black Magno (Matte)',
    interiorColor: 'Exclusive Nappa Leather Titanium Grey / Black',
    availability: 'Available',
    tagline: 'Brutal elegance sculpted from motorsport DNA.',
    description: 'The AMG GT 63 S Coupe combines long-distance grand touring comfort with supercar lap times. Handcrafted under the AMG "One Man, One Engine" philosophy, boasting active roll stabilization and fully variable all-wheel drive.',
    referenceNumber: 'AUR-AMG-7719',
    location: 'Showroom Port El Kantaoui, Sousse',
    mainImage: LOCAL_PROFILE_IMAGE,
    heroRevealImage: LOCAL_PROFILE_IMAGE,
    exteriorPerspectives: [
      {
        id: 'amg-profile',
        name: 'Sculptural GT Profile',
        image: LOCAL_PROFILE_IMAGE,
        caption: 'Muscular shoulders and elongated hood housing the front-mid mounted 4.0L V8.'
      },
      {
        id: 'amg-front',
        name: 'Panamericana Radiator Grille',
        image: LOCAL_HERO_IMAGE,
        caption: '14 vertical chromed louvres paying homage to the historic 300 SL racing car.'
      },
      {
        id: 'amg-wheels',
        name: 'Forged Cross-Spoke Alloys',
        image: LOCAL_WHEEL_IMAGE,
        caption: '21-inch AMG forged wheels with ceramic composite high-performance braking.'
      },
      {
        id: 'amg-cockpit',
        name: 'Aviation-Inspired Console',
        image: LOCAL_COCKPIT_IMAGE,
        caption: 'V8-styled center console with color display buttons and ambient lighting array.'
      }
    ],
    interiorFeatures: [
      {
        id: 'amg-interior',
        name: 'Performance Bucket Seats',
        image: LOCAL_COCKPIT_IMAGE,
        description: 'Contoured lateral bolsters with integrated pneumatic adjustment for custom fit.'
      }
    ],
    galleryImages: [
      LOCAL_PROFILE_IMAGE,
      LOCAL_HERO_IMAGE,
      LOCAL_COCKPIT_IMAGE,
      LOCAL_WHEEL_IMAGE
    ],
    highlights: [
      {
        title: 'Active Aero',
        subtitle: 'AIRPANEL & Retractable Wing',
        description: 'Automated louvres in the underbody manage airflow to reduce front axle lift to near zero.',
        metric: '3.2s',
        metricLabel: '0–100 km/h'
      },
      {
        title: 'Torque Vectoring',
        subtitle: 'Fully Variable 4MATIC+',
        description: 'Seamless transition between all-wheel traction and 100% rear-wheel drift capability.',
        metric: '800 Nm',
        metricLabel: 'Peak Torque'
      },
      {
        title: 'Handcrafted Power',
        subtitle: 'Affalterbach Engineering',
        description: 'Twin-scroll turbochargers positioned inside the cylinder banks ("Hot Inside V").',
        metric: '585 HP',
        metricLabel: 'Output'
      }
    ],
    specifications: {
      engine: '4.0L Handcrafted AMG V8 Bi-Turbo',
      horsepower: 585,
      torque: 800,
      acceleration: 3.2,
      maximumSpeed: 315,
      transmission: 'AMG SPEEDSHIFT MCT 9G Dual-Clutch',
      fuelType: 'Super Plus Unleaded (98 RON)',
      consumption: '14.1 L / 100 km',
      mileage: 2400,
      driveType: '4MATIC',
      curbWeight: '1,970 kg',
      displacement: '3,982 cc'
    }
  },
  {
    id: 'bmw-m4-competition',
    slug: 'bmw-m4-competition',
    brand: 'BMW',
    model: 'M4 Competition Coupe',
    trim: 'M xDrive / Carbon Package',
    year: 2024,
    price: 445000,
    currency: 'TND',
    mileage: 3100,
    condition: 'Certified Pre-Owned',
    category: 'Sports',
    fuelType: 'M TwinPower Turbo Inline-6',
    transmission: '8-Speed M Steptronic with Drivelogic',
    engine: '3.0-Liter BMW M TwinPower Turbo High-Rev S58',
    horsepower: 530,
    torque: 650,
    acceleration: 3.5,
    maximumSpeed: 290,
    consumption: '10.1 L/100km',
    driveType: 'AWD',
    exteriorColor: 'Frozen Deep Grey Metallic',
    interiorColor: 'Full Merino Leather Silverstone / Black',
    availability: 'Available',
    tagline: 'Razor-sharp precision. Built to master the apex.',
    description: 'A pure instrument of driving fidelity. Powered by the high-revving S58 twin-turbo straight-six, the M4 Competition delivers visceral acceleration with relentless cornering grip through the rear-biased M xDrive system.',
    referenceNumber: 'AUR-M4-5502',
    location: 'Showroom Les Berges du Lac, Tunis',
    mainImage: LOCAL_WHEEL_IMAGE,
    heroRevealImage: LOCAL_HERO_IMAGE,
    exteriorPerspectives: [
      {
        id: 'm4-wheels',
        name: 'M Carbon Ceramic Brakes',
        image: LOCAL_WHEEL_IMAGE,
        caption: 'Staggered 19/20-inch 826M double-spoke wheels with gold ceramic calipers.'
      },
      {
        id: 'm4-front',
        name: 'Frameless M Kidney Grille',
        image: LOCAL_HERO_IMAGE,
        caption: 'Horizontal double slats engineered for optimized cooling air volume.'
      },
      {
        id: 'm4-profile',
        name: 'Carbon-Fiber Reinforced Roof',
        image: LOCAL_PROFILE_IMAGE,
        caption: 'Lowers the vehicle center of gravity and enhances body torsional rigidity.'
      },
      {
        id: 'm4-cockpit',
        name: 'BMW Curved Display',
        image: LOCAL_COCKPIT_IMAGE,
        caption: '14.9-inch touchscreen merging seamlessly with 12.3-inch instrument cluster.'
      }
    ],
    interiorFeatures: [
      {
        id: 'm-seats',
        name: 'M Carbon Bucket Seats',
        image: LOCAL_COCKPIT_IMAGE,
        description: 'Track-ready structural carbon shells saving 9.6 kg compared to standard M sport seats.'
      }
    ],
    galleryImages: [
      LOCAL_WHEEL_IMAGE,
      LOCAL_HERO_IMAGE,
      LOCAL_PROFILE_IMAGE,
      LOCAL_COCKPIT_IMAGE
    ],
    highlights: [
      {
        title: 'M xDrive Architecture',
        subtitle: 'Intelligent All-Wheel Drive',
        description: 'Rear-biased standard distribution with selectable pure 2WD drift mode.',
        metric: '3.5s',
        metricLabel: '0–100 km/h'
      },
      {
        title: 'High-Revving S58',
        subtitle: 'Twin Mono-Scroll Turbos',
        description: 'Forged lightweight crankshaft and 3D-printed cylinder head core for weight reduction.',
        metric: '530 HP',
        metricLabel: 'Power'
      },
      {
        title: 'Carbon Ceramic Stopping',
        subtitle: 'Fade-Free Deceleration',
        description: 'Massive composite discs resistant to extreme thermal loads under sustained track duty.',
        metric: '650 Nm',
        metricLabel: 'Torque'
      }
    ],
    specifications: {
      engine: '3.0L BMW M TwinPower Turbo Inline-6',
      horsepower: 530,
      torque: 650,
      acceleration: 3.5,
      maximumSpeed: 290,
      transmission: '8-Speed M Steptronic with Drivelogic',
      fuelType: 'Super Plus Unleaded (98 RON)',
      consumption: '10.1 L / 100 km',
      mileage: 3100,
      driveType: 'AWD',
      curbWeight: '1,780 kg',
      displacement: '2,993 cc'
    }
  },
  {
    id: 'audi-r8',
    slug: 'audi-r8',
    brand: 'Audi',
    model: 'R8 V10 Performance',
    trim: 'Quattro Green Hell Tribute',
    year: 2023,
    price: 735000,
    currency: 'TND',
    mileage: 4800,
    condition: 'Collector Rare',
    category: 'Supercar',
    fuelType: 'Naturally Aspirated V10',
    transmission: '7-Speed S Tronic Dual-Clutch',
    engine: '5.2-Liter Naturally Aspirated FSI V10',
    horsepower: 620,
    torque: 580,
    acceleration: 3.1,
    maximumSpeed: 331,
    consumption: '12.9 L/100km',
    driveType: 'Quattro',
    exteriorColor: 'Kemora Grey Metallic with Gloss Carbon Sideblades',
    interiorColor: 'Fine Nappa Leather with Diamond Stitching',
    availability: 'Available',
    tagline: 'The final pure naturally aspirated symphony.',
    description: 'The swan song of naturally aspirated engineering. Revving past 8,700 RPM, the Audi R8 V10 shares over 50% of its components with the LMS GT3 racecar, delivering instant throttle response and legendary Quattro all-weather grip.',
    referenceNumber: 'AUR-R8-0091',
    location: 'Showroom Port El Kantaoui, Sousse',
    mainImage: LOCAL_HERO_IMAGE,
    heroRevealImage: LOCAL_PROFILE_IMAGE,
    exteriorPerspectives: [
      {
        id: 'r8-front',
        name: 'Singleframe Honeycomb Grille',
        image: LOCAL_HERO_IMAGE,
        caption: 'Wide low aperture flanked by laser light technology offering 600m visibility range.'
      },
      {
        id: 'r8-profile',
        name: 'Carbon Fiber Sideblades',
        image: LOCAL_PROFILE_IMAGE,
        caption: 'Split two-piece carbon aero blades directing intake air directly to the mid-ship V10.'
      },
      {
        id: 'r8-wheels',
        name: '20-Inch Milled Titanium Wheels',
        image: LOCAL_WHEEL_IMAGE,
        caption: 'Lightweight dynamic 5-double spoke design with ceramic wave brakes.'
      },
      {
        id: 'r8-cockpit',
        name: 'Audi Virtual Cockpit Monoposto',
        image: LOCAL_COCKPIT_IMAGE,
        caption: 'Wraparound cockpit placing all vehicle systems on the steering wheel satellite buttons.'
      }
    ],
    interiorFeatures: [
      {
        id: 'r8-interior',
        name: 'Monoposto Arc',
        image: LOCAL_COCKPIT_IMAGE,
        description: 'Large contoured arch enveloping the driver seat inspired by single-seater racecars.'
      }
    ],
    galleryImages: [
      LOCAL_HERO_IMAGE,
      LOCAL_PROFILE_IMAGE,
      LOCAL_COCKPIT_IMAGE,
      LOCAL_WHEEL_IMAGE
    ],
    highlights: [
      {
        title: '8,700 RPM Redline',
        subtitle: 'Naturally Aspirated Purity',
        description: 'Zero turbo lag. Linear surge of mechanical propulsion and an uninhibited exhaust note.',
        metric: '3.1s',
        metricLabel: '0–100 km/h'
      },
      {
        title: 'Mid-Engine Balance',
        subtitle: 'Dry-Sump Lubrication',
        description: 'Low-slung engine mounting point lowers roll center for exceptional lateral g-force tolerance.',
        metric: '620 HP',
        metricLabel: 'Power'
      },
      {
        title: 'Quattro Mastery',
        subtitle: 'Mechanical Differential',
        description: 'Electrohydraulic multi-plate clutch responds in milliseconds to maximize corner exit traction.',
        metric: '331 km/h',
        metricLabel: 'Top Speed'
      }
    ],
    specifications: {
      engine: '5.2L Naturally Aspirated FSI V10',
      horsepower: 620,
      torque: 580,
      acceleration: 3.1,
      maximumSpeed: 331,
      transmission: '7-Speed S Tronic Dual-Clutch',
      fuelType: 'Premium Unleaded 98 RON',
      consumption: '12.9 L / 100 km',
      mileage: 4800,
      driveType: 'Quattro',
      curbWeight: '1,595 kg',
      displacement: '5,204 cc'
    }
  },
  {
    id: 'range-rover-sport-sv',
    slug: 'range-rover-sport-sv',
    brand: 'Land Rover',
    model: 'Range Rover Sport SV',
    trim: 'Edition One Carbon Spec',
    year: 2024,
    price: 765000,
    currency: 'TND',
    mileage: 950,
    condition: 'New',
    category: 'Luxury SUV',
    fuelType: 'Twin-Turbo Mild-Hybrid V8',
    transmission: '8-Speed Automatic with Paddle Shift',
    engine: '4.4-Liter Twin-Turbocharged MHEV V8',
    horsepower: 635,
    torque: 750,
    acceleration: 3.8,
    maximumSpeed: 290,
    consumption: '11.8 L/100km',
    driveType: 'AWD',
    exteriorColor: 'Carbon Bronze Matte with Exposed Carbon Hood',
    interiorColor: 'Ultrafabrics Cinder Grey & Light Cloud',
    availability: 'Reserved',
    tagline: 'Uncompromising luxury matched with hypercar chassis composure.',
    description: 'The pinnacle of high-performance luxury sport utility. Featuring the world’s first 6D Dynamics hydraulic interlinked suspension system that virtually eliminates pitch and roll without anti-roll bars, coupled with carbon fiber wheels saving 76 kg.',
    referenceNumber: 'AUR-SV-9911',
    location: 'Showroom Les Berges du Lac, Tunis',
    mainImage: LOCAL_PROFILE_IMAGE,
    heroRevealImage: LOCAL_HERO_IMAGE,
    exteriorPerspectives: [
      {
        id: 'sv-profile',
        name: 'Muscular Stance & Flush Glazing',
        image: LOCAL_PROFILE_IMAGE,
        caption: 'Floating roof architecture with satin carbon aero diffuser and quad exhaust outlets.'
      },
      {
        id: 'sv-front',
        name: 'Carbon Fiber Aerodynamics',
        image: LOCAL_HERO_IMAGE,
        caption: 'Exposed carbon fiber bonnet and active cooling ducting for the twin-turbo V8.'
      },
      {
        id: 'sv-wheels',
        name: '23-Inch Carbon Fiber Wheels',
        image: LOCAL_WHEEL_IMAGE,
        caption: 'World-first 23-inch carbon wheels reducing rotational unsprung mass by 35.6 kg.'
      },
      {
        id: 'sv-cockpit',
        name: 'SV Body and Soul Seats',
        image: LOCAL_COCKPIT_IMAGE,
        caption: 'Vibro-acoustic SUBPAC technology embedded directly inside the luxury seating.'
      }
    ],
    interiorFeatures: [
      {
        id: 'sv-interior',
        name: 'Acoustic Soundstage',
        image: LOCAL_COCKPIT_IMAGE,
        description: '29-speaker Meridian Signature Sound System with active road noise cancellation.'
      }
    ],
    galleryImages: [
      LOCAL_PROFILE_IMAGE,
      LOCAL_HERO_IMAGE,
      LOCAL_COCKPIT_IMAGE,
      LOCAL_WHEEL_IMAGE
    ],
    highlights: [
      {
        title: '6D Dynamics',
        subtitle: 'Interlinked Hydraulic Damping',
        description: 'Eliminates traditional sway bars for revolutionary compliance over broken asphalt while cornering flat.',
        metric: '3.8s',
        metricLabel: '0–100 km/h'
      },
      {
        title: 'Bespoke Braking',
        subtitle: 'Brembo Octyma Calipers',
        description: 'Eight-piston front brake calipers with cross-drilled ceramic discs offer relentless stopping stamina.',
        metric: '635 HP',
        metricLabel: 'Peak Output'
      },
      {
        title: 'Sensory Immersion',
        subtitle: 'Body and Soul Seat (BASS)',
        description: 'Translates high-fidelity audio into subtle wellness vibrations that lower heart rate during transit.',
        metric: '750 Nm',
        metricLabel: 'Torque'
      }
    ],
    specifications: {
      engine: '4.4L Twin-Turbocharged MHEV V8',
      horsepower: 635,
      torque: 750,
      acceleration: 3.8,
      maximumSpeed: 290,
      transmission: '8-Speed Automatic with Paddle Shift',
      fuelType: 'Petrol MHEV',
      consumption: '11.8 L / 100 km',
      mileage: 950,
      driveType: 'AWD',
      curbWeight: '2,485 kg',
      displacement: '4,395 cc'
    }
  },
  {
    id: 'mercedes-benz-s-class',
    slug: 'mercedes-benz-s-class',
    brand: 'Mercedes-Benz',
    model: 'S-Class S 580',
    trim: '4MATIC Long Wheelbase First Class',
    year: 2024,
    price: 585000,
    currency: 'TND',
    mileage: 1200,
    condition: 'New',
    category: 'Luxury Sedan',
    fuelType: 'Twin-Turbo V8 with EQ Boost',
    transmission: '9G-TRONIC 9-Speed Automatic',
    engine: '4.0-Liter V8 Biturbo with Integrated Starter-Generator',
    horsepower: 503,
    torque: 700,
    acceleration: 4.4,
    maximumSpeed: 250,
    consumption: '9.8 L/100km',
    driveType: '4MATIC',
    exteriorColor: 'Onyx Black Metallic',
    interiorColor: 'Exclusive Nappa Leather Sienna Brown / Black',
    availability: 'Available',
    tagline: 'The absolute sanctuary of modern luxury and serenity.',
    description: 'The definitive benchmark of automotive craftsmanship. Featuring rear-axle steering with 10 degrees of lock, E-ACTIVE BODY CONTROL active suspension, augmented reality head-up display, and executive rear seating with heated neck cushions.',
    referenceNumber: 'AUR-S580-3321',
    location: 'Showroom Port El Kantaoui, Sousse',
    mainImage: LOCAL_COCKPIT_IMAGE,
    heroRevealImage: LOCAL_HERO_IMAGE,
    exteriorPerspectives: [
      {
        id: 's-cockpit',
        name: 'First-Class Rear Executive Suite',
        image: LOCAL_COCKPIT_IMAGE,
        caption: 'Continuous center console with temperature-controlled cup holders and folding tables.'
      },
      {
        id: 's-front',
        name: 'Digital Light Technology',
        image: LOCAL_HERO_IMAGE,
        caption: 'Over 2.6 million micro-mirrors projecting guidance symbols directly onto the road.'
      },
      {
        id: 's-profile',
        name: 'Elongated Executive Proportions',
        image: LOCAL_PROFILE_IMAGE,
        caption: 'Long wheelbase configuration with flush-fitting door handles extending on approach.'
      },
      {
        id: 's-wheels',
        name: 'Multi-Spoke Light Alloys',
        image: LOCAL_WHEEL_IMAGE,
        caption: '21-inch high-gloss forged wheels with acoustic foam-damped performance tires.'
      }
    ],
    interiorFeatures: [
      {
        id: 's-comfort',
        name: 'Energizing Comfort Programs',
        image: LOCAL_COCKPIT_IMAGE,
        description: 'Synchronizes fragrance, ambient lighting, and 10 massage programs to combat driver fatigue.'
      }
    ],
    galleryImages: [
      LOCAL_COCKPIT_IMAGE,
      LOCAL_HERO_IMAGE,
      LOCAL_PROFILE_IMAGE,
      LOCAL_WHEEL_IMAGE
    ],
    highlights: [
      {
        title: 'Chassis Serenity',
        subtitle: 'E-Active Body Control',
        description: 'Road Surface Scan cameras analyze the pavement ahead up to 1,000 times per second.',
        metric: '4.4s',
        metricLabel: '0–100 km/h'
      },
      {
        title: 'Acoustic Insulation',
        subtitle: 'Acoustic Comfort Glass',
        description: 'Dual-laminated acoustic panes with infrared reflective coating isolate exterior city clamor.',
        metric: '503 HP',
        metricLabel: 'System Output'
      },
      {
        title: 'Rear Steering',
        subtitle: '10-Degree Turning Lock',
        description: 'Reduces the turning circle to that of a compact hatchback for effortless city maneuvering.',
        metric: '250 km/h',
        metricLabel: 'Governed Top Speed'
      }
    ],
    specifications: {
      engine: '4.0L V8 Biturbo with EQ Boost',
      horsepower: 503,
      torque: 700,
      acceleration: 4.4,
      maximumSpeed: 250,
      transmission: '9G-TRONIC 9-Speed Automatic',
      fuelType: 'Petrol MHEV',
      consumption: '9.8 L / 100 km',
      mileage: 1200,
      driveType: '4MATIC',
      curbWeight: '2,145 kg',
      displacement: '3,982 cc'
    }
  },
  {
    id: 'bmw-x5-m-competition',
    slug: 'bmw-x5-m-competition',
    brand: 'BMW',
    model: 'X5 M Competition',
    trim: 'M Driver Package',
    year: 2024,
    price: 565000,
    currency: 'TND',
    mileage: 3800,
    condition: 'Certified Pre-Owned',
    category: 'Luxury SUV',
    fuelType: 'Twin-Turbo V8 with 48V Technology',
    transmission: '8-Speed M Steptronic with Drivelogic',
    engine: '4.4-Liter M TwinPower Turbo V8 (S68)',
    horsepower: 625,
    torque: 750,
    acceleration: 3.9,
    maximumSpeed: 290,
    consumption: '12.9 L/100km',
    driveType: 'AWD',
    exteriorColor: 'Marina Bay Blue Metallic',
    interiorColor: 'BMW Individual Full Leather Merino Taruma Brown',
    availability: 'Available',
    tagline: 'Dominant command with track-honed precision.',
    description: 'An unstoppable statement of authority. Powered by the all-new electrified S68 V8, the X5 M Competition marries sports car dynamics with commanding utility, sports exhaust thunder, and adaptive M suspension Professional.',
    referenceNumber: 'AUR-X5M-1022',
    location: 'Showroom Les Berges du Lac, Tunis',
    mainImage: LOCAL_PROFILE_IMAGE,
    heroRevealImage: LOCAL_HERO_IMAGE,
    exteriorPerspectives: [
      {
        id: 'x5-profile',
        name: 'Broad High-Shoulder Stance',
        image: LOCAL_PROFILE_IMAGE,
        caption: 'M gills on the front wings and quad black chrome 100mm tailpipe trims.'
      },
      {
        id: 'x5-front',
        name: 'Horizontal M Kidney Louvres',
        image: LOCAL_HERO_IMAGE,
        caption: 'All-black front apron with enlarged cooling apertures for three radiator modules.'
      },
      {
        id: 'x5-wheels',
        name: '21/22-Inch Star-Spoke Forged Alloys',
        image: LOCAL_WHEEL_IMAGE,
        caption: 'High-rigidity forged construction paired with Michelin Pilot Sport 4S rubber.'
      },
      {
        id: 'x5-cockpit',
        name: 'M Gear Selector & Red Accent Buttons',
        image: LOCAL_COCKPIT_IMAGE,
        caption: 'Illuminated M logo on sports seats and configurable red M1/M2 drive mode toggles.'
      }
    ],
    interiorFeatures: [
      {
        id: 'x5-interior',
        name: 'Carbon Fiber Trim & Bowers & Wilkins',
        image: LOCAL_COCKPIT_IMAGE,
        description: 'Diamond Dome audio tweeters illuminated behind etched stainless steel grilles.'
      }
    ],
    galleryImages: [
      LOCAL_PROFILE_IMAGE,
      LOCAL_HERO_IMAGE,
      LOCAL_COCKPIT_IMAGE,
      LOCAL_WHEEL_IMAGE
    ],
    highlights: [
      {
        title: 'Cross-Bank Exhaust Manifold',
        subtitle: 'S68 V8 Architecture',
        description: 'Exhaust energy routed uniformly to twin dual-scroll turbochargers for instant spooling.',
        metric: '3.9s',
        metricLabel: '0–100 km/h'
      },
      {
        title: 'Active Roll Stabilization',
        subtitle: '48V Electric Anti-Roll',
        description: 'High-speed actuators apply opposing torque in corners to eliminate body lean.',
        metric: '625 HP',
        metricLabel: 'Peak Horsepower'
      },
      {
        title: 'M Dynamic Mode',
        subtitle: 'Controlled Drift Envelope',
        description: 'Permits measured wheel slip for enthusiast drivers while maintaining safety envelope.',
        metric: '750 Nm',
        metricLabel: 'Torque'
      }
    ],
    specifications: {
      engine: '4.4L BMW M TwinPower Turbo V8 (S68)',
      horsepower: 625,
      torque: 750,
      acceleration: 3.9,
      maximumSpeed: 290,
      transmission: '8-Speed M Steptronic with Drivelogic',
      fuelType: 'Super Plus Unleaded (98 RON)',
      consumption: '12.9 L / 100 km',
      mileage: 3800,
      driveType: 'AWD',
      curbWeight: '2,310 kg',
      displacement: '4,395 cc'
    }
  },
  {
    id: 'porsche-cayenne-turbo-gt',
    slug: 'porsche-cayenne-turbo-gt',
    brand: 'Porsche',
    model: 'Cayenne Turbo GT Coupe',
    trim: 'Weissach Carbon Lightweight Spec',
    year: 2024,
    price: 790000,
    currency: 'TND',
    mileage: 1400,
    condition: 'New',
    category: 'Supercar',
    fuelType: 'Twin-Turbo V8',
    transmission: '8-Speed Tiptronic S',
    engine: '4.0-Liter Twin-Turbocharged V8 with Titanium Exhaust',
    horsepower: 659,
    torque: 850,
    acceleration: 3.3,
    maximumSpeed: 305,
    consumption: '14.1 L/100km',
    driveType: 'AWD',
    exteriorColor: 'Arctic Grey with Exposed Carbon Wing',
    interiorColor: 'Alcantara Interior with Neodyme Gold Stitching',
    availability: 'Available',
    tagline: 'The Nürburgring record-holder. SUV practicality, hypercar pace.',
    description: 'The fastest, sharpest SUV ever conceived in Stuttgart. Featuring a titanium center-exit exhaust, ceramic composite brakes as standard, 17mm lower ride height, and bespoke Pirelli P Zero Corsa tires developed specifically for this chassis.',
    referenceNumber: 'AUR-GT-4019',
    location: 'Showroom Port El Kantaoui, Sousse',
    mainImage: LOCAL_HERO_IMAGE,
    heroRevealImage: LOCAL_PROFILE_IMAGE,
    exteriorPerspectives: [
      {
        id: 'cayenne-front',
        name: 'Aggressive GT Front Apron',
        image: LOCAL_HERO_IMAGE,
        caption: 'Enlarged cooling air intakes and carbon side plates on the front spoiler lip.'
      },
      {
        id: 'cayenne-profile',
        name: 'Contoured Carbon Roofline',
        image: LOCAL_PROFILE_IMAGE,
        caption: 'Carbon roof structure and carbon side plates on the adaptive roof spoiler.'
      },
      {
        id: 'cayenne-wheels',
        name: '22-Inch GT Design Neodyme Wheels',
        image: LOCAL_WHEEL_IMAGE,
        caption: 'Finished in satin Neodyme gold housing standard 440mm Porsche Ceramic Composite Brakes.'
      },
      {
        id: 'cayenne-cockpit',
        name: 'Alcantara Sport Chrono Cockpit',
        image: LOCAL_COCKPIT_IMAGE,
        caption: 'Center marking in Neodyme on the GT multifunction sports steering wheel.'
      }
    ],
    interiorFeatures: [
      {
        id: 'gt-seats',
        name: 'Four-Seat Configuration',
        image: LOCAL_COCKPIT_IMAGE,
        description: 'Sports seats front and rear with perforated Alcantara center panels and embossed turbo GT lettering.'
      }
    ],
    galleryImages: [
      LOCAL_HERO_IMAGE,
      LOCAL_PROFILE_IMAGE,
      LOCAL_COCKPIT_IMAGE,
      LOCAL_WHEEL_IMAGE
    ],
    highlights: [
      {
        title: 'Nürburgring Proven',
        subtitle: '7:38.925 Official Record',
        description: 'Outperformed iconic sports coupes on the Nordschleife through bespoke chassis tuning.',
        metric: '3.3s',
        metricLabel: '0–100 km/h'
      },
      {
        title: 'Titanium Exhaust',
        subtitle: 'Center-Mounted Tailpipes',
        description: 'Heat-resistant lightweight titanium alloy saves significant weight and produces an untamed acoustic roar.',
        metric: '659 HP',
        metricLabel: 'Peak Power'
      },
      {
        title: 'PCCB Standard',
        subtitle: 'Ceramic Composite Braking',
        description: '10-piston aluminum monobloc fixed calipers clamp massive composite carbon discs.',
        metric: '850 Nm',
        metricLabel: 'Torque'
      }
    ],
    specifications: {
      engine: '4.0L Twin-Turbocharged V8 with Titanium Exhaust',
      horsepower: 659,
      torque: 850,
      acceleration: 3.3,
      maximumSpeed: 305,
      transmission: '8-Speed Tiptronic S',
      fuelType: 'Super Plus Unleaded (98 RON)',
      consumption: '14.1 L / 100 km',
      mileage: 1400,
      driveType: 'AWD',
      curbWeight: '2,220 kg',
      displacement: '3,996 cc'
    }
  }
];

export const INITIAL_TEST_DRIVES: TestDriveBooking[] = [
  {
    id: 'td-101',
    vehicleId: 'porsche-911-carrera',
    vehicleName: 'Porsche 911 Carrera GTS',
    fullName: 'Youssef Ben Salah',
    email: 'y.bensalah@carthage-capital.tn',
    phone: '+216 98 452 881',
    date: '2026-11-28',
    time: '14:00',
    location: 'Showroom Les Berges du Lac, Tunis',
    driverLicenseNumber: 'TN-8849-0128',
    notes: 'Interested in track pack and enclosed delivery to Gammarth.',
    createdAt: '2026-11-20T10:15:00Z',
    status: 'Confirmed'
  },
  {
    id: 'td-102',
    vehicleId: 'mercedes-amg-gt',
    vehicleName: 'Mercedes-Benz AMG GT 63 S Coupe',
    fullName: 'Mehdi Trabelsi',
    email: 'm.trabelsi@sahel-holdings.tn',
    phone: '+216 29 794 609',
    date: '2026-12-02',
    time: '11:00',
    location: 'Showroom Port El Kantaoui, Sousse',
    driverLicenseNumber: 'TN-7721-9941',
    notes: 'Requesting private coastal test itinerary in Sousse.',
    createdAt: '2026-11-19T16:40:00Z',
    status: 'Pending'
  }
];

export const INITIAL_INQUIRIES: ContactInquiry[] = [
  {
    id: 'inq-201',
    fullName: 'Amira Khelifi',
    email: 'amira.khelifi@mediterranean-estates.tn',
    phone: '+216 55 894 177',
    subject: 'Bespoke Commissioning for Porsche Cayenne Turbo GT',
    message: 'We are seeking an allocation for immediate collection in Tunis (Les Berges du Lac) with custom PTS (Paint to Sample) exterior if available.',
    vehicleInterest: 'Porsche Cayenne Turbo GT Coupe',
    createdAt: '2026-11-18T12:00:00Z',
    status: 'Replied'
  }
];

// Local storage keys
const STORAGE_KEY_VEHICLES = 'aureon_inventory_tn_v1';
const STORAGE_KEY_TEST_DRIVES = 'aureon_test_drives_tn_v1';
const STORAGE_KEY_INQUIRIES = 'aureon_inquiries_tn_v1';

const LEGACY_LOCAL_IMAGES: Record<string, string> = {
  '/src/assets/images/hero_automotive_reveal_1794058140677.jpg': LOCAL_HERO_IMAGE,
  '/src/assets/images/car_cockpit_luxury_1794058139918.jpg': LOCAL_COCKPIT_IMAGE,
  '/src/assets/images/car_amg_gt_profile_1794058141342.jpg': LOCAL_PROFILE_IMAGE,
  '/src/assets/images/car_m4_detail_wheel_1794058140567.jpg': LOCAL_WHEEL_IMAGE
};

function normalizeImagePath(image: string | undefined): string {
  if (!image) return LOCAL_HERO_IMAGE;
  if (LEGACY_LOCAL_IMAGES[image]) return LEGACY_LOCAL_IMAGES[image];
  if (image.startsWith('/assets/')) return `${import.meta.env.BASE_URL}${image.slice(1)}`;
  return image;
}

function normalizeVehicleImages(vehicle: Vehicle): Vehicle {
  return {
    ...vehicle,
    mainImage: normalizeImagePath(vehicle.mainImage),
    heroRevealImage: vehicle.heroRevealImage ? normalizeImagePath(vehicle.heroRevealImage) : undefined,
    exteriorPerspectives: (vehicle.exteriorPerspectives || []).map((perspective) => ({
      ...perspective,
      image: normalizeImagePath(perspective.image)
    })),
    interiorFeatures: (vehicle.interiorFeatures || []).map((feature) => ({
      ...feature,
      image: normalizeImagePath(feature.image)
    })),
    galleryImages: (vehicle.galleryImages || []).map(normalizeImagePath)
  };
}

export function getStoredVehicles(): Vehicle[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_VEHICLES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_VEHICLES, JSON.stringify(INITIAL_VEHICLES));
      return INITIAL_VEHICLES;
    }
    const storedVehicles = JSON.parse(raw) as Vehicle[];
    if (!Array.isArray(storedVehicles)) return INITIAL_VEHICLES;
    const normalizedVehicles = storedVehicles.map(normalizeVehicleImages);
    localStorage.setItem(STORAGE_KEY_VEHICLES, JSON.stringify(normalizedVehicles));
    return normalizedVehicles;
  } catch (err) {
    console.error('Failed reading vehicles from storage', err);
    return INITIAL_VEHICLES;
  }
}

export function saveVehicles(vehicles: Vehicle[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_VEHICLES, JSON.stringify(vehicles));
  } catch (err) {
    console.error('Failed saving vehicles to storage', err);
  }
}

export function getStoredTestDrives(): TestDriveBooking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_TEST_DRIVES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_TEST_DRIVES, JSON.stringify(INITIAL_TEST_DRIVES));
      return INITIAL_TEST_DRIVES;
    }
    return JSON.parse(raw);
  } catch (err) {
    return INITIAL_TEST_DRIVES;
  }
}

export function saveTestDrives(bookings: TestDriveBooking[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_TEST_DRIVES, JSON.stringify(bookings));
  } catch (err) {
    console.error('Failed saving test drives to storage', err);
  }
}

export function addTestDrive(booking: TestDriveBooking): void {
  const existing = getStoredTestDrives();
  saveTestDrives([booking, ...existing]);
}

export function getStoredInquiries(): ContactInquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_INQUIRIES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(INITIAL_INQUIRIES));
      return INITIAL_INQUIRIES;
    }
    return JSON.parse(raw);
  } catch (err) {
    return INITIAL_INQUIRIES;
  }
}

export function saveInquiries(inquiries: ContactInquiry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_INQUIRIES, JSON.stringify(inquiries));
  } catch (err) {
    console.error('Failed saving inquiries to storage', err);
  }
}

export function addInquiry(inquiry: ContactInquiry): void {
  const existing = getStoredInquiries();
  saveInquiries([inquiry, ...existing]);
}

export const DEALERSHIP_CONFIG = {
  name: 'AUREON MOTORS TUNISIA',
  tagline: 'The Curated Showroom for Exceptional Performance',
  phone: '+216 71 860 880',
  whatsapp: '+216 29 860 880',
  email: 'concierge@aureonmotors.tn',
  showrooms: [
    {
      city: 'Tunis',
      address: 'Rue du Lac Biwa, Les Berges du Lac 1, 1053 Tunis, Tunisia',
      phone: '+216 71 860 880',
      hours: 'Mon–Sat: 09:00 – 19:00 | Private Sunday viewings by appointment'
    },
    {
      city: 'Sousse',
      address: 'Boulevard du 14 Janvier, Port El Kantaoui, 4089 Sousse, Tunisia',
      phone: '+216 73 348 400',
      hours: 'Mon–Fri: 09:00 – 18:30 | Sat: 10:00 – 17:00'
    }
  ]
};

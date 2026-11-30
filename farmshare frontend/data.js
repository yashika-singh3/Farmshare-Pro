// Mock Database of Farm Equipment for FarmShare Platform
const INITIAL_EQUIPMENT = [
  {
    id: "fs-101",
    title: "John Deere 5050D 4WD Utility Tractor",
    category: "tractors",
    type: "both",
    baseDailyRate: 2400,
    salePrice: 780000,
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1000&q=80",
    specs: {
      hp: 50,
      year: 2022,
      hoursUsed: 620,
      fuel: "Diesel",
      transmission: "8 Forward + 4 Reverse Collarshift",
      pto: "540 RPM Standard"
    },
    location: {
      village: "Karnal",
      district: "Karnal",
      state: "Haryana",
      distanceKm: 6.5
    },
    condition: {
      grade: "A+",
      score: 95,
      tires: 92,
      hydraulics: 98,
      engine: 96,
      cosmetic: 94,
      verifiedDate: "Oct 2026",
      verified: true
    },
    suitableFor: {
      soils: ["clay", "loam", "alluvial", "sandy"],
      crops: ["wheat", "paddy", "sugarcane", "cotton", "maize"],
      minAcres: 5,
      maxAcres: 40,
      tillageSpeed: "Medium-High"
    },
    demandStatus: "high", // high, peak, normal, low
    featured: true,
    owner: {
      name: "Sukhwinder Dhillon",
      rating: 4.9,
      reviewsCount: 38,
      verifiedFarmer: true,
      phone: "+91 98120 44521"
    }
  },
  {
    id: "fs-102",
    title: "Claas Dominator 130 Multi-Crop Combine Harvester",
    category: "harvesters",
    type: "rent",
    baseDailyRate: 7500,
    salePrice: 2850000,
    image: "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?auto=format&fit=crop&w=1000&q=80",
    specs: {
      hp: 75,
      year: 2023,
      hoursUsed: 310,
      fuel: "Diesel",
      cutterBarWidth: "11.5 feet (3.5 m)",
      grainTankCapacity: "2400 Liters"
    },
    location: {
      village: "Ludhiana Rural",
      district: "Ludhiana",
      state: "Punjab",
      distanceKm: 14.2
    },
    condition: {
      grade: "A",
      score: 93,
      tires: 90,
      hydraulics: 95,
      engine: 94,
      cosmetic: 92,
      verifiedDate: "Oct 2026",
      verified: true
    },
    suitableFor: {
      soils: ["loam", "clay", "alluvial"],
      crops: ["wheat", "paddy", "soybean", "mustard"],
      minAcres: 10,
      maxAcres: 120,
      tillageSpeed: "High"
    },
    demandStatus: "peak",
    featured: true,
    owner: {
      name: "Baljeet Brar",
      rating: 4.8,
      reviewsCount: 52,
      verifiedFarmer: true,
      phone: "+91 98723 11890"
    }
  },
  {
    id: "fs-103",
    title: "Shaktiman Semi-Champion Rotavator (7 Feet)",
    category: "tillers",
    type: "both",
    baseDailyRate: 1100,
    salePrice: 125000,
    image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=1000&q=80",
    specs: {
      requiredHp: "45-55 HP",
      hp: 50,
      year: 2023,
      hoursUsed: 180,
      bladesCount: "54 Boron Steel L-Type Blades",
      workingWidth: "7.0 Feet"
    },
    location: {
      village: "Kurukshetra Outer",
      district: "Kurukshetra",
      state: "Haryana",
      distanceKm: 4.8
    },
    condition: {
      grade: "A+",
      score: 96,
      tires: 98,
      hydraulics: 95,
      engine: 96,
      cosmetic: 95,
      verifiedDate: "Sep 2026",
      verified: true
    },
    suitableFor: {
      soils: ["clay", "loam", "black"],
      crops: ["wheat", "paddy", "vegetables", "sugarcane"],
      minAcres: 2,
      maxAcres: 35,
      tillageSpeed: "Fast"
    },
    demandStatus: "normal",
    featured: false,
    owner: {
      name: "Harish Verma",
      rating: 4.9,
      reviewsCount: 29,
      verifiedFarmer: true,
      phone: "+91 94165 77123"
    }
  },
  {
    id: "fs-104",
    title: "Mahindra Yuvo Tech+ 585 DI Heavy Tractor",
    category: "tractors",
    type: "sale",
    baseDailyRate: 2600,
    salePrice: 690000,
    image: "https://images.unsplash.com/photo-1544986581-efac024faf62?auto=format&fit=crop&w=1000&q=80",
    specs: {
      hp: 49.3,
      year: 2021,
      hoursUsed: 940,
      fuel: "Diesel",
      liftingCapacity: "1700 kg",
      pto: "44.8 HP PTO"
    },
    location: {
      village: "Ambala Cantt",
      district: "Ambala",
      state: "Haryana",
      distanceKm: 18.0
    },
    condition: {
      grade: "B+",
      score: 87,
      tires: 82,
      hydraulics: 89,
      engine: 90,
      cosmetic: 85,
      verifiedDate: "Aug 2026",
      verified: true
    },
    suitableFor: {
      soils: ["clay", "sandy", "loam"],
      crops: ["wheat", "paddy", "cotton", "maize"],
      minAcres: 4,
      maxAcres: 30,
      tillageSpeed: "Medium"
    },
    demandStatus: "normal",
    featured: false,
    owner: {
      name: "Ramanpreet Kaur",
      rating: 4.7,
      reviewsCount: 19,
      verifiedFarmer: true,
      phone: "+91 99881 33499"
    }
  },
  {
    id: "fs-105",
    title: "Agribot 16L Agricultural Drone Sprayer with Radar",
    category: "sprayers",
    type: "rent",
    baseDailyRate: 3200,
    salePrice: 580000,
    image: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=1000&q=80",
    specs: {
      hp: 0,
      year: 2024,
      tankCapacity: "16 Liters",
      coverageRate: "25-30 Acres / day",
      batteryLife: "4 Sets Smart LiPo Batteries",
      gps: "Centimeter RTK Precision"
    },
    location: {
      village: "Patiala North",
      district: "Patiala",
      state: "Punjab",
      distanceKm: 8.9
    },
    condition: {
      grade: "A+",
      score: 98,
      tires: 100,
      hydraulics: 99,
      engine: 97,
      cosmetic: 98,
      verifiedDate: "Oct 2026",
      verified: true
    },
    suitableFor: {
      soils: ["alluvial", "clay", "sandy", "loam", "rocky"],
      crops: ["cotton", "paddy", "wheat", "vegetables", "sugarcane"],
      minAcres: 3,
      maxAcres: 100,
      tillageSpeed: "Ultra Fast"
    },
    demandStatus: "peak",
    featured: true,
    owner: {
      name: "TechKisan Agro Solutions",
      rating: 5.0,
      reviewsCount: 64,
      verifiedFarmer: true,
      phone: "+91 97812 00112"
    }
  },
  {
    id: "fs-106",
    title: "National Automatic 9-Tyne Seed Cum Fertilizer Drill",
    category: "seeders",
    type: "both",
    baseDailyRate: 950,
    salePrice: 88000,
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1000&q=80",
    specs: {
      requiredHp: "35-45 HP",
      hp: 40,
      year: 2022,
      hoursUsed: 120,
      rows: "9 Tynes adjustable",
      capacity: "Seed 50kg + Fertilizer 50kg"
    },
    location: {
      village: "Panipat Rural",
      district: "Panipat",
      state: "Haryana",
      distanceKm: 22.5
    },
    condition: {
      grade: "A",
      score: 91,
      tires: 90,
      hydraulics: 92,
      engine: 93,
      cosmetic: 89,
      verifiedDate: "Sep 2026",
      verified: true
    },
    suitableFor: {
      soils: ["loam", "sandy", "alluvial"],
      crops: ["wheat", "mustard", "gram", "barley"],
      minAcres: 3,
      maxAcres: 25,
      tillageSpeed: "Medium"
    },
    demandStatus: "high",
    featured: false,
    owner: {
      name: "Kuldeep Malik",
      rating: 4.6,
      reviewsCount: 14,
      verifiedFarmer: true,
      phone: "+91 98960 76543"
    }
  },
  {
    id: "fs-107",
    title: "Sonalika DI 745 III Sikander High-Torque Tractor",
    category: "tractors",
    type: "rent",
    baseDailyRate: 2200,
    salePrice: 650000,
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1000&q=80",
    specs: {
      hp: 50,
      year: 2023,
      hoursUsed: 440,
      fuel: "Diesel",
      liftingCapacity: "1800 kg",
      pto: "Multi-Speed Reverse PTO"
    },
    location: {
      village: "Mohali Sector 120",
      district: "SAS Nagar",
      state: "Punjab",
      distanceKm: 11.0
    },
    condition: {
      grade: "A+",
      score: 94,
      tires: 93,
      hydraulics: 96,
      engine: 95,
      cosmetic: 92,
      verifiedDate: "Oct 2026",
      verified: true
    },
    suitableFor: {
      soils: ["clay", "loam", "alluvial"],
      crops: ["paddy", "wheat", "maize", "sugarcane"],
      minAcres: 5,
      maxAcres: 35,
      tillageSpeed: "Medium-High"
    },
    demandStatus: "high",
    featured: false,
    owner: {
      name: "Jaspreet Gill",
      rating: 4.9,
      reviewsCount: 31,
      verifiedFarmer: true,
      phone: "+91 98144 88201"
    }
  },
  {
    id: "fs-108",
    title: "Fieldking Heavy Duty 2-Bottom Hydraulic Reversible MB Plough",
    category: "tillers",
    type: "both",
    baseDailyRate: 850,
    salePrice: 95000,
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80",
    specs: {
      requiredHp: "50-65 HP",
      hp: 55,
      year: 2023,
      hoursUsed: 140,
      workingDepth: "12-14 Inches",
      furrows: "2 Furrow Heavy Boron Steel"
    },
    location: {
      village: "Fatehabad",
      district: "Fatehabad",
      state: "Haryana",
      distanceKm: 27.0
    },
    condition: {
      grade: "A",
      score: 92,
      tires: 95,
      hydraulics: 91,
      engine: 93,
      cosmetic: 90,
      verifiedDate: "Oct 2026",
      verified: true
    },
    suitableFor: {
      soils: ["clay", "black", "hardpan"],
      crops: ["cotton", "sugarcane", "paddy", "wheat"],
      minAcres: 6,
      maxAcres: 45,
      tillageSpeed: "Medium"
    },
    demandStatus: "normal",
    featured: false,
    owner: {
      name: "Surender Bishnoi",
      rating: 4.8,
      reviewsCount: 22,
      verifiedFarmer: true,
      phone: "+91 94660 33211"
    }
  }
];

// Presets for the Image Condition Verification tool
const DEMO_INSPECTIONS = {
  tractor: {
    name: "John Deere 5050D Tractor",
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80",
    grade: "A+",
    overallScore: 95,
    summary: "Engine compression optimal, tire treads at 92% depth. No hydraulic leaks observed at main pump seals.",
    tags: [
      { top: "68%", left: "28%", label: "Rear Tire Tread", status: "good", desc: "92% remaining (18.4x30 Apollo)" },
      { top: "45%", left: "55%", label: "Engine Bay Block", status: "good", desc: "Clean seal, zero oil weeping" },
      { top: "60%", left: "75%", label: "Front Axle & Steering", status: "good", desc: "No tie-rod play detected" },
      { top: "52%", left: "38%", label: "Hydraulic 3-Point Hitch", status: "good", desc: "Rated 1600kg lift intact" }
    ],
    metrics: {
      tires: 92,
      hydraulics: 98,
      engine: 96,
      chassis: 94
    }
  },
  harvester: {
    name: "Claas Dominator Harvester",
    image: "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?auto=format&fit=crop&w=800&q=80",
    grade: "A",
    overallScore: 91,
    summary: "Cutter bar knives sharp. Threshing drum rasp bars 85% life. Feeder house chain tension verified.",
    tags: [
      { top: "62%", left: "20%", label: "Front Cutter Bar", status: "good", desc: "Blades aligned, 88% sharpness" },
      { top: "40%", left: "45%", label: "Grain Elevator", status: "good", desc: "Pulleys tight, clean rubber flights" },
      { top: "50%", left: "70%", label: "Threshing Rotor", status: "warning", desc: "Minor chaff buildup, normal wear" },
      { top: "72%", left: "50%", label: "Main Drive Belt", status: "good", desc: "Tension within OEM spec" }
    ],
    metrics: {
      tires: 89,
      hydraulics: 93,
      engine: 94,
      chassis: 88
    }
  },
  rotavator: {
    name: "Shaktiman 7ft Rotavator",
    image: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80",
    grade: "A+",
    overallScore: 96,
    summary: "All 54 L-type boron steel blades sharpened and balanced. Heavy multi-speed gearbox oil fresh.",
    tags: [
      { top: "55%", left: "30%", label: "Rotor Blades Assembly", status: "good", desc: "54 blades intact, 95% metal life" },
      { top: "35%", left: "60%", label: "Gearbox Housing", status: "good", desc: "Seals pristine, EP-140 oil level full" },
      { top: "65%", left: "75%", label: "PTO Drive Shaft", status: "good", desc: "Shear bolt safety clutch verified" }
    ],
    metrics: {
      tires: 100, // implement
      hydraulics: 95,
      engine: 96,
      chassis: 94
    }
  }
};


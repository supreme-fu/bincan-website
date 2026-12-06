export type CategoryId =
  | "cube-ice-makers"
  | "crescent-ice-makers"
  | "horizontal-refrigeration"
  | "vertical-refrigeration"
  | "display-cabinets"
  | "stainless-workbenches";

export interface ProductCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  heroImage: string;
  metricBadge: string;
  productCount: number;
}

export interface ProductSpecRow {
  model: string;
  dimensions: string;
  capacityLabel: string; // Daily ice output OR Net Volume
  secondaryCapacity?: string; // Ice storage bin OR Temp range
  power: string;
  voltage: string;
  cooling: string;
  extra?: string; // Plug / Refrigerant / Finish
}

export interface ProductSeries {
  slug: string;
  category: CategoryId;
  name: string;
  subtitle: string;
  badge: string;
  summary: string;
  heroImage: string;
  gallery: { src: string; alt: string; isCutout?: boolean }[];
  iceType?: "Square / Half-Square / Large Square" | "Crescent (Moon)";
  outputRange?: string; // e.g. "36 – 54 kg / 24h"
  capacityMetric: string; // Quick card badge
  highlights: string[];
  applications: string[];
  specColumns: {
    capacityHeader: string;
    secondaryHeader?: string;
    extraHeader?: string;
  };
  specs: ProductSpecRow[];
  specNote: string;
  featured?: boolean;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "cube-ice-makers",
    name: "Cube Ice Makers",
    shortName: "Cube Ice Makers",
    tagline: "36 to 850 kg / 24h",
    description:
      "Crystal square and half-square ice systems from compact undercounter machines to edible ice factory units and integrated bar stations.",
    heroImage: "/images/products/cube-split-large.webp",
    metricBadge: "8 Series • 36 to 850 kg/24h",
    productCount: 8,
  },
  {
    id: "crescent-ice-makers",
    name: "Crescent Ice Makers",
    shortName: "Crescent Ice",
    tagline: "130 to 430 kg / 24h",
    description:
      "Hard, bubble-free, non-clumping crescent ice built for fast drink chilling and clean bar presentation.",
    heroImage: "/images/products/crescent-split.webp",
    metricBadge: "2 Series • 130 to 430 kg/24h",
    productCount: 2,
  },
  {
    id: "horizontal-refrigeration",
    name: "Undercounter Refrigeration",
    shortName: "Horizontal Fridges",
    tagline: "130 to 480 L • Chiller / Freezer",
    description:
      "Heavy-duty 304 stainless steel chillers, freezers, dual-temp cabinets, and GN pan salad prep tables built for busy kitchens and bars.",
    heroImage: "/images/products/fridge-horizontal-chiller.webp",
    metricBadge: "4 Series • 900 to 2000 mm",
    productCount: 4,
  },
  {
    id: "vertical-refrigeration",
    name: "Upright Refrigeration",
    shortName: "Vertical Fridges",
    tagline: "460 to 1,350 L • Eco R290",
    description:
      "2-door, 4-door, and 6-door upright commercial chillers, freezers, and dual-temp cabinets with all-copper evaporators.",
    heroImage: "/images/products/fridge-vertical-4door.webp",
    metricBadge: "2 / 4 / 6 Door • R290",
    productCount: 1,
  },
  {
    id: "display-cabinets",
    name: "Fruit Display Cabinets",
    shortName: "Display Cabinets",
    tagline: "93% Clarity Anti-Fog Glass",
    description:
      "Countertop and floor-standing refrigerated showcases with heated anti-fog double glass and warm display lighting.",
    heroImage: "/images/products/display-floor-fruit.webp",
    metricBadge: "Countertop / Floor • 125 to 512 L",
    productCount: 1,
  },
  {
    id: "stainless-workbenches",
    name: "Stainless Steel Workbenches",
    shortName: "Bar Workbenches",
    tagline: "Custom Store Fabrication",
    description:
      "Modular brushed 304 stainless steel and matte black beverage stations with dual sinks, insulated ice bins, glass rinsers, and tea barrel racks.",
    heroImage: "/images/products/workbench-silver.webp",
    metricBadge: "Custom Sizing",
    productCount: 1,
  },
];

export const PRODUCTS: ProductSeries[] = [
  // 1. Under-Counter Integrated Cube Ice Maker
  {
    slug: "bx-80-120-undercounter-cube-ice-maker",
    category: "cube-ice-makers",
    name: "BX-80 / 100 / 120 Undercounter Cube Ice Maker",
    subtitle: "Compact Self-Contained Flow-Water Ice Machine",
    badge: "Under-Counter Series",
    summary:
      "Engineered with an oversized copper-nickel evaporator, enlarged condenser, and world-renowned compressor that increases overall ice yield by 17%–25% inside a compact 500 mm footprint.",
    heroImage: "/images/products/cube-undercounter.webp",
    gallery: [
      {
        src: "/images/products/cube-undercounter.webp",
        alt: "BINCAN BX-100 under-counter integrated cube ice maker",
        isCutout: true,
      },
      {
        src: "/images/products/detail-cube-ice.webp",
        alt: "Crystal clear flow-water square cube ice",
      },
      {
        src: "/images/applications/bar-craft-drinks.webp",
        alt: "Crystal cube ice chilling bottled beverages",
      },
    ],
    iceType: "Square / Half-Square / Large Square",
    outputRange: "36 – 54 kg / 24h",
    capacityMetric: "36–54 kg/24h",
    highlights: [
      "Flow-water freezing removes dissolved impurities for dense, crystal-clear, slow-melting ice",
      "High-efficiency copper-nickel evaporator delivers rapid freezing and clean ice harvest",
      "Oversized heat-exchange system boosts production capacity by 17%–25% vs. standard units",
      "Available in three ice profiles: Half-Square (13×30×22 mm), Standard Square (22×22×22 mm), and Large Square (40×40×22 mm)",
      "Air-cooled or water-cooled options with world-renowned compressor components",
    ],
    applications: ["Boutique Coffee Shops", "Cocktail & Craft Bars", "VIP Lounges", "Office Pantries"],
    specColumns: {
      capacityHeader: "Max Output (24h)",
      secondaryHeader: "Bin Storage",
      extraHeader: "Std. Plug",
    },
    specs: [
      {
        model: "BX-80",
        dimensions: "500 × 580 × 830 mm",
        capacityLabel: "36 kg",
        secondaryCapacity: "18 kg",
        voltage: "220V/50Hz (110V/60Hz opt.)",
        power: "380 W",
        cooling: "Air (A) / Water (W)",
        extra: "10A Plug",
      },
      {
        model: "BX-100",
        dimensions: "500 × 580 × 830 mm",
        capacityLabel: "45 kg",
        secondaryCapacity: "18 kg",
        voltage: "220V/50Hz (110V/60Hz opt.)",
        power: "450 W",
        cooling: "Air (A) / Water (W)",
        extra: "10A Plug",
      },
      {
        model: "BX-120",
        dimensions: "500 × 580 × 830 mm",
        capacityLabel: "54 kg",
        secondaryCapacity: "18 kg",
        voltage: "220V/50Hz (110V/60Hz opt.)",
        power: "460 W",
        cooling: "Air (A) / Water (W)",
        extra: "10A Plug",
      },
    ],
    specNote:
      "24-hour output rated at 21°C ambient temperature. Cooling: A = Air-Cooled, W = Water-Cooled. Export voltages (110V/60Hz, 220V/60Hz) and regional plugs available on order.",
    featured: true,
  },

  // 2. Integrated Standalone Cube Ice Maker
  {
    slug: "bx-150-260-integrated-cube-ice-maker",
    category: "cube-ice-makers",
    name: "BX-150 / 210 / 260 Integrated Cube Ice Maker",
    subtitle: "Mid-Capacity All-in-One Commercial Ice Machine",
    badge: "Best Seller",
    summary:
      "Built with high-density CFC-free polyurethane foam insulation for extended ice retention even in warm kitchens, paired with fully automated microcomputer monitoring.",
    heroImage: "/images/products/cube-integrated.webp",
    gallery: [
      {
        src: "/images/products/cube-integrated.webp",
        alt: "BINCAN BX-210 integrated commercial cube ice maker",
        isCutout: true,
      },
      {
        src: "/images/products/detail-cube-ice.webp",
        alt: "Crystal hexahedral square ice cubes",
      },
    ],
    iceType: "Square / Half-Square / Large Square",
    outputRange: "67 – 118 kg / 24h",
    capacityMetric: "67–118 kg/24h",
    highlights: [
      "High-density thick-wall foaming significantly slows ice melt in high-temperature commercial environments",
      "Advanced copper-nickel evaporator for fast freeze cycles, clean drop, and lower electricity cost",
      "Smart microcomputer sensing system automates water intake, ice thickness, and bin-full shutoff",
      "Adaptive condenser thermal sensing stabilizes output across shifting seasonal ambient temperatures",
      "Adjustable leveling legs (+50 mm) for seamless alignment under counters or beside prep stations",
    ],
    applications: ["Specialty Tea & Coffee Chains", "Casual Dining Restaurants", "Hotel Breakfast Buffets", "Pubs & Bistros"],
    specColumns: {
      capacityHeader: "Max Output (24h)",
      secondaryHeader: "Bin Storage",
      extraHeader: "Std. Plug",
    },
    specs: [
      {
        model: "BX-150",
        dimensions: "660 × 660 × 920 mm (+50)",
        capacityLabel: "67 kg",
        secondaryCapacity: "45 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "520 W",
        cooling: "Air (A) / Water (W)",
        extra: "10A Plug",
      },
      {
        model: "BX-210",
        dimensions: "660 × 660 × 920 mm (+50)",
        capacityLabel: "95 kg",
        secondaryCapacity: "45 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "630 W",
        cooling: "Air (A) / Water (W)",
        extra: "10A Plug",
      },
      {
        model: "BX-260",
        dimensions: "660 × 660 × 920 mm (+50)",
        capacityLabel: "118 kg",
        secondaryCapacity: "45 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "700 W",
        cooling: "Air (A) / Water (W)",
        extra: "10A Plug",
      },
    ],
    specNote:
      "Height adjustable +50 mm via leveling feet. 24-hour output rated at 21°C ambient temperature. Export voltage & plug customization available.",
    featured: true,
  },

  // 3. Modular Split Cube Ice Maker (BX-300 / 350 / 420)
  {
    slug: "bx-300-420-split-cube-ice-maker",
    category: "cube-ice-makers",
    name: "BX-300 / 350 / 420 Modular Split Cube Ice Maker",
    subtitle: "High-Output 565 mm Slim-Width Split System",
    badge: "Modular Split",
    summary:
      "Equipped with internal-thread copper condensers, German EBM ultra-quiet fans rated up to 40°C ambient operation, and Japanese solenoid valves for fast, reliable harvest.",
    heroImage: "/images/products/cube-split-medium.webp",
    gallery: [
      {
        src: "/images/products/cube-split-medium.webp",
        alt: "BINCAN BX-300 to BX-420 modular split cube ice maker",
        isCutout: true,
      },
      {
        src: "/images/products/detail-cube-ice.webp",
        alt: "Clear commercial cube ice",
      },
    ],
    iceType: "Square / Half-Square / Large Square",
    outputRange: "135 – 189 kg / 24h",
    capacityMetric: "135–189 kg/24h",
    highlights: [
      "German EBM ultra-quiet cooling fan + internal-thread copper condenser engineered for continuous operation at 40°C ambient",
      "Japanese high-temperature solenoid valve ensures rapid, consistent ice harvest",
      "Fully automated microcomputer control with integrated self-cleaning cycle",
      "Two-piece modular head + 120 kg storage bin simplifies narrow-doorway delivery and installation",
      "Slim 565 mm width fits tight back-of-house beverage corridors",
    ],
    applications: ["High-Volume Milk Tea & Coffee Stores", "Full-Service Restaurants", "Nightclubs & KTVs", "Hotel Banquet Kitchens"],
    specColumns: {
      capacityHeader: "Max Output (24h)",
      secondaryHeader: "Bin Storage",
      extraHeader: "Std. Plug",
    },
    specs: [
      {
        model: "BX-300",
        dimensions: "565 × 830 × 1580 mm (+50)",
        capacityLabel: "135 kg",
        secondaryCapacity: "120 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "750 W",
        cooling: "Air (A) / Water (W)",
        extra: "10A Plug",
      },
      {
        model: "BX-350",
        dimensions: "565 × 830 × 1580 mm (+50)",
        capacityLabel: "158 kg",
        secondaryCapacity: "120 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "800 W",
        cooling: "Air (A) / Water (W)",
        extra: "10A Plug",
      },
      {
        model: "BX-420",
        dimensions: "565 × 830 × 1580 mm (+50)",
        capacityLabel: "189 kg",
        secondaryCapacity: "120 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "830 W",
        cooling: "Air (A) / Water (W)",
        extra: "10A Plug",
      },
    ],
    specNote:
      "Height adjustable +50 mm. Rated at 21°C ambient. Export voltages (110V/60Hz, 220V/60Hz) available upon request.",
  },

  // 4. Commercial Split Cube Ice Maker (BX-500 / 600 / 700 / 800)
  {
    slug: "bx-500-800-split-cube-ice-maker",
    category: "cube-ice-makers",
    name: "BX-500 / 600 / 700 / 800 Commercial Split Ice Maker",
    subtitle: "Heavy-Duty 200 kg Bin Modular System",
    badge: "Flagship Commercial",
    summary:
      "Precision CNC-formed stainless housing with screwless 2-second quick-release front door for fast maintenance, plus pressure-regulated water-saving cooling on water-cooled models.",
    heroImage: "/images/products/cube-split-large.webp",
    gallery: [
      {
        src: "/images/products/cube-split-large.webp",
        alt: "BINCAN BX-500 to BX-800 commercial split cube ice machine",
        isCutout: true,
      },
      {
        src: "/images/products/detail-cube-ice.webp",
        alt: "Commercial crystal cube ice",
      },
    ],
    iceType: "Square / Half-Square / Large Square",
    outputRange: "225 – 360 kg / 24h",
    capacityMetric: "225–360 kg/24h",
    highlights: [
      "Tool-free screwless lift-off front door removes in 2 seconds for rapid cleaning and lower service labor",
      "Imported CNC single-pass sheet metal forming achieves 99% dimensional precision",
      "Water-cooled variant incorporates an automatic pressure-regulating valve to optimize water consumption",
      "Generous 200 kg insulated storage bin handles peak rush hours effortlessly",
      "World-renowned refrigeration core components for whisper-smooth, long-life operation",
    ],
    applications: ["Flagship Beverage Chains", "4 & 5-Star Hotels", "Resort Bars", "Seafood & Supermarket Displays"],
    specColumns: {
      capacityHeader: "Max Output (24h)",
      secondaryHeader: "Bin Storage",
      extraHeader: "Std. Plug",
    },
    specs: [
      {
        model: "BX-500",
        dimensions: "765 × 830 × 1650 mm (+50)",
        capacityLabel: "225 kg",
        secondaryCapacity: "200 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "950 W",
        cooling: "Air (A) / Water (W)",
        extra: "16A Plug",
      },
      {
        model: "BX-600",
        dimensions: "765 × 830 × 1650 mm (+50)",
        capacityLabel: "270 kg",
        secondaryCapacity: "200 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "1050 W",
        cooling: "Air (A) / Water (W)",
        extra: "16A Plug",
      },
      {
        model: "BX-700",
        dimensions: "765 × 830 × 1650 mm (+50)",
        capacityLabel: "315 kg",
        secondaryCapacity: "200 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "1400 W",
        cooling: "Air (A) / Water (W)",
        extra: "16A Plug",
      },
      {
        model: "BX-800",
        dimensions: "765 × 830 × 1650 mm (+50)",
        capacityLabel: "360 kg",
        secondaryCapacity: "200 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "1500 W",
        cooling: "Air (A) / Water (W)",
        extra: "16A Plug",
      },
    ],
    specNote:
      "Height adjustable +50 mm. Rated at 21°C ambient temperature. Standard 220V/50Hz; 110V/60Hz & 220V/60Hz export configurations available.",
    featured: true,
  },

  // 5. High-Capacity Split Cube Ice Maker (BX-1000 / 1200)
  {
    slug: "bx-1000-1200-heavy-duty-split-ice-maker",
    category: "cube-ice-makers",
    name: "BX-1000 / 1200 Heavy-Duty Split Ice Maker",
    subtitle: "Double-Plated Thick Copper Evaporator • Up to 540 kg/24h",
    badge: "High Capacity",
    summary:
      "Built for continuous high-demand operations with thickened pure copper piping, double-layer plated food-grade ice plates engineered for up to 8 years of evaporator life, and soft-close damper bin doors.",
    heroImage: "/images/products/cube-split-xl.webp",
    gallery: [
      {
        src: "/images/products/cube-split-xl.webp",
        alt: "BINCAN BX-1000 and BX-1200 heavy-duty split cube ice maker",
        isCutout: true,
      },
    ],
    iceType: "Square / Half-Square / Large Square",
    outputRange: "450 – 540 kg / 24h",
    capacityMetric: "450–540 kg/24h",
    highlights: [
      "Thickened copper-tube & copper-plate evaporator with double-layer food-grade plating for up to 8-year service life",
      "Genuine 0.8 mm heavy-wall pure copper refrigeration tubing resists vibration and deformation",
      "Soft-close cushioned damper bin door prevents slamming and extends bin durability",
      "Integrated water trough drain port simplifies scheduled sanitation and flushing",
      "Microcomputer diagnostics & adaptive condensation control for unattended reliability",
    ],
    applications: ["Large Banquet Venues", "Central Catering Kitchens", "C-Store Ice Supply Hubs", "Theme Parks & Resorts"],
    specColumns: {
      capacityHeader: "Max Output (24h)",
      secondaryHeader: "Bin Storage",
      extraHeader: "Std. Plug",
    },
    specs: [
      {
        model: "BX-1000",
        dimensions: "765 × 830 × 1870 mm (+50)",
        capacityLabel: "450 kg",
        secondaryCapacity: "200 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "2300 W",
        cooling: "Air (A) / Water (W)",
        extra: "16A Plug",
      },
      {
        model: "BX-1200",
        dimensions: "765 × 830 × 1870 mm (+50)",
        capacityLabel: "540 kg",
        secondaryCapacity: "200 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "2500 W",
        cooling: "Air (A) / Water (W)",
        extra: "16A Plug",
      },
    ],
    specNote:
      "Height adjustable +50 mm. Rated at 21°C ambient temperature. Custom export voltage configurations supported.",
  },

  // 6. Industrial Double-Door Split Ice Maker (BX-1400 / 1900)
  {
    slug: "bx-1400-1900-industrial-ice-factory-maker",
    category: "cube-ice-makers",
    name: "BX-1400 / 1900 Industrial Edible Ice Plant Maker",
    subtitle: "Double-Door Split Ice Machine • 495 kg Bulk Storage",
    badge: "Ice Factory Series",
    summary:
      "Flagship double-door industrial cube ice machine engineered specifically for commercial edible ice plants and bulk ice distributors, delivering up to 850 kg per 24 hours.",
    heroImage: "/images/products/cube-industrial-factory.webp",
    gallery: [
      {
        src: "/images/products/cube-industrial-factory.webp",
        alt: "BINCAN BX-1900 industrial double-door split cube ice machine",
        isCutout: true,
      },
      {
        src: "/images/products/detail-evaporator-dual.webp",
        alt: "Dual high-output copper-nickel evaporator assembly",
      },
    ],
    iceType: "Square / Half-Square / Large Square",
    outputRange: "630 – 850 kg / 24h",
    capacityMetric: "630–850 kg/24h",
    highlights: [
      "Designated flagship model (BX-1900) built for commercial edible ice factories and wholesale bag-ice production",
      "Dual-evaporator core with German EBM ultra-quiet fans rated for nonstop 40°C ambient operation",
      "Symmetric French double-door chassis with brass accent strip for ergonomic bulk ice scooping",
      "Massive 495 kg insulated bin reduces bagging interruptions during peak summer demand",
      "Precision CNC-formed stainless steel chassis with modular split delivery",
    ],
    applications: ["Edible Ice Factories", "Packaged Ice Wholesalers", "Large Hotels & Casinos", "Food Processing & Cold-Chain"],
    specColumns: {
      capacityHeader: "Max Output (24h)",
      secondaryHeader: "Bin Storage",
      extraHeader: "Power Cable",
    },
    specs: [
      {
        model: "BX-1400",
        dimensions: "1260 × 830 × 1775 mm (+50)",
        capacityLabel: "630 kg",
        secondaryCapacity: "495 kg",
        voltage: "220V / 50Hz",
        power: "2800 W",
        cooling: "Air (A) / Water (W)",
        extra: "3-Core Direct Wire",
      },
      {
        model: "BX-1900",
        dimensions: "1260 × 830 × 1970 mm (+50)",
        capacityLabel: "850 kg",
        secondaryCapacity: "495 kg",
        voltage: "380V / 50Hz (3-Phase)",
        power: "3800 W",
        cooling: "Air (A) / Water (W)",
        extra: "5-Core Direct Wire",
      },
    ],
    specNote:
      "Height adjustable +50 mm. Hardwired commercial power cable (no plug). 60Hz and regional industrial voltages available on export order.",
    featured: true,
  },

  // 7. Integrated Bar Counter Ice Maker
  {
    slug: "bx-bar-integrated-ice-maker",
    category: "cube-ice-makers",
    name: "Integrated Bar Ice Maker (BX-100AW / 300AW)",
    subtitle: "Front-Breathing Stainless Countertop Bar Ice System",
    badge: "Chain Store Favorite",
    summary:
      "Front-intake and front-exhaust ventilation lets this food-grade 304 stainless steel ice maker operate flush inside tight beverage counters, with a choice of solid insulated foam door or viewing glass door.",
    heroImage: "/images/products/bar-integrated-foam.webp",
    gallery: [
      {
        src: "/images/products/bar-integrated-foam.webp",
        alt: "BINCAN integrated bar-counter ice maker with stainless steel foam door",
        isCutout: true,
      },
      {
        src: "/images/products/bar-integrated-glass.webp",
        alt: "BINCAN integrated bar-counter ice maker with transparent glass viewing door",
        isCutout: true,
      },
    ],
    iceType: "Square / Half-Square / Large Square",
    outputRange: "36 – 135 kg / 24h",
    capacityMetric: "36–135 kg/24h",
    highlights: [
      "100% front-facing air intake and exhaust — installs flush into narrow coffee and milk tea bars without side clearance",
      "Two door options: Type A Integrated Stainless Foam Door or Type B Illuminated Glass Viewing Window",
      "Genuine Lianzhong 304 food-grade stainless steel with anti-corrosion treatment doubles as a heavy-duty work surface",
      "Trusted by major milk tea and specialty coffee chain operators",
      "Counter width and layout fully customizable to match your store's bar line",
    ],
    applications: ["Bubble Tea & Fruit Tea Chains", "Specialty Coffee Bars", "Craft Cocktail Counters", "Compact Kiosks"],
    specColumns: {
      capacityHeader: "Max Output (24h)",
      secondaryHeader: "Bin Storage",
      extraHeader: "Std. Plug",
    },
    specs: [
      {
        model: "BX-100AW / 120AW / 150AW",
        dimensions: "1000 × 760 × 800 mm (+50)",
        capacityLabel: "36 / 45 / 67 kg",
        secondaryCapacity: "27 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "520 W",
        cooling: "Air (A) / Water (W)",
        extra: "10A Plug",
      },
      {
        model: "BX-210AW / 260AW / 300AW",
        dimensions: "1200 × 760 × 800 mm (+50)",
        capacityLabel: "95 / 118 / 135 kg",
        secondaryCapacity: "45 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "630 W",
        cooling: "Air (A) / Water (W)",
        extra: "10A Plug",
      },
    ],
    specNote:
      "Choose Option A (Stainless Foam Door) or Option B (Glass Viewing Window). Countertop dimensions can be customized to project drawings.",
  },

  // 8. Split Bar-Counter Ice Station
  {
    slug: "bx-bar-split-ice-maker",
    category: "cube-ice-makers",
    name: "Split Bar Ice Station (BX-420AW / 500AW)",
    subtitle: "All-in-One Bar Workstation: Sink + Tea Rack + Ice Bin + Ice Maker",
    badge: "Turnkey Bar Unit",
    summary:
      "Combines a high-output 190–225 kg/24h split ice maker with a 140 kg integrated ice trough, built-in prep sink, and overhead tea barrel shelf inside one 1,800 mm brushed stainless steel station.",
    heroImage: "/images/products/bar-split.webp",
    gallery: [
      {
        src: "/images/products/bar-split.webp",
        alt: "BINCAN BX-420AW and BX-500AW split bar-counter ice station",
        isCutout: true,
      },
    ],
    iceType: "Square / Half-Square / Large Square",
    outputRange: "190 – 225 kg / 24h",
    capacityMetric: "190–225 kg/24h",
    highlights: [
      "4-in-1 commercial beverage layout: prep sink + tea barrel rack + 140 kg insulated ice trough + split ice maker",
      "Brushed 304 stainless steel top with raised waterproof backsplash edge keeps workspaces clean and dry",
      "High daily output (190–225 kg/24h) eliminates ice runs during peak drink rush",
      "Custom lengths, sink positions, and glass-rinser cutouts fabricated to order",
    ],
    applications: ["High-Volume Milk Tea Shops", "Coffee & Juice Bars", "Cocktail Lounges & KTVs", "Western Restaurants"],
    specColumns: {
      capacityHeader: "Max Output (24h)",
      secondaryHeader: "Bin Storage",
      extraHeader: "Std. Plug",
    },
    specs: [
      {
        model: "BX-420AW",
        dimensions: "1800 × 760 × 800+550 mm",
        capacityLabel: "190 kg",
        secondaryCapacity: "140 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "1200 W",
        cooling: "Air (A) / Water (W)",
        extra: "10A Plug",
      },
      {
        model: "BX-500AW",
        dimensions: "1800 × 760 × 800+550 mm",
        capacityLabel: "225 kg",
        secondaryCapacity: "140 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "1400 W",
        cooling: "Air (A) / Water (W)",
        extra: "16A Plug",
      },
    ],
    specNote:
      "Height shown as 800 mm work counter + 550 mm overhead gantry. Custom bar configurations available.",
  },

  // 9. Integrated Crescent (Moon) Ice Maker
  {
    slug: "bx-300-integrated-crescent-ice-maker",
    category: "crescent-ice-makers",
    name: "BX-300 Integrated Crescent (Moon) Ice Maker",
    subtitle: "Flat Stainless Bar-Top Workspace • Front Exhaust • 130 kg/24h",
    badge: "Crescent Ice Series",
    summary:
      "Produces crystal-clear, hard, non-sticking crescent moon ice with zero trapped air bubbles — featuring a flat stainless steel top work surface and front-vented design for tight bars.",
    heroImage: "/images/products/crescent-integrated.webp",
    gallery: [
      {
        src: "/images/products/crescent-integrated.webp",
        alt: "BINCAN BX-300 integrated crescent moon ice maker",
        isCutout: true,
      },
      {
        src: "/images/products/detail-crescent-ice.webp",
        alt: "Close-up of crystal clear bubble-free crescent moon ice",
      },
      {
        src: "/images/products/detail-crescent-evaporator.webp",
        alt: "Precision crescent ice evaporator assembly",
      },
    ],
    iceType: "Crescent (Moon)",
    outputRange: "130 kg / 24h",
    capacityMetric: "130 kg/24h",
    highlights: [
      "Crystal-clear crescent ice (35×30×10 mm or 40×35×10 mm, 10 g, 2% moisture) resists clumping and melts slowly",
      "Flat brushed Lianzhong 304 stainless steel top doubles as a usable bar prep counter",
      "Front-exhaust airflow + internal-thread copper condenser + German EBM fan operate reliably in cramped 40°C spaces",
      "Microcomputer automation with world-renowned compressor components",
    ],
    applications: ["Craft Cocktail Bars", "Specialty Iced Coffee Chains", "Japanese & Asian Dining", "Hotel Lobby Lounges"],
    specColumns: {
      capacityHeader: "Max Output (24h)",
      secondaryHeader: "Bin Storage",
      extraHeader: "Std. Plug",
    },
    specs: [
      {
        model: "BX-300 (Crescent)",
        dimensions: "680 × 660 × 1050 mm",
        capacityLabel: "130 kg",
        secondaryCapacity: "40 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "700 W",
        cooling: "Water-Cooled (W)",
        extra: "10A Plug",
      },
    ],
    specNote:
      "Crescent ice sizes: 35×30×10 mm or 40×35×10 mm (~10 g, 2% water content). Custom export voltage available.",
    featured: true,
  },

  // 10. Split Crescent (Moon) Ice Maker
  {
    slug: "bx-420-1000-split-crescent-ice-maker",
    category: "crescent-ice-makers",
    name: "BX-420 / 500 / 700 / 1000 Split Crescent Ice Maker",
    subtitle: "Smart Touchscreen Control • High-Output Moon Ice System",
    badge: "High-Output Crescent",
    summary:
      "Multi-year R&D crescent ice architecture designed to maximize liquid contact area for rapid beverage cooling, complete with an intelligent touchscreen controller and one-touch cleaning.",
    heroImage: "/images/products/crescent-split.webp",
    gallery: [
      {
        src: "/images/products/crescent-split.webp",
        alt: "BINCAN split crescent moon ice maker series",
        isCutout: true,
      },
      {
        src: "/images/products/detail-crescent-ice.webp",
        alt: "Bubble-free crescent ice clarity",
      },
      {
        src: "/images/applications/crescent-cocktails.webp",
        alt: "Crescent ice cooling citrus drinks",
      },
    ],
    iceType: "Crescent (Moon)",
    outputRange: "180 – 430 kg / 24h",
    capacityMetric: "180–430 kg/24h",
    highlights: [
      "Curved crescent geometry increases beverage surface contact for ultra-fast cooling and splash-free pouring",
      "Intelligent large-screen controller features one-touch automatic cleaning and sanitation mode",
      "Clean, organized internal engineering layout makes routine inspection and service effortless",
      "Adaptive condensation sensing stabilizes output across humid tropical and coastal climates",
      "Available with 120 kg or 200 kg insulated stainless steel storage bins",
    ],
    applications: ["High-Volume Tea & Coffee Chains", "Cocktail & Nightlife Venues", "Resorts & Cruise Hospitality", "Fine Dining"],
    specColumns: {
      capacityHeader: "Max Output (24h)",
      secondaryHeader: "Bin Storage",
      extraHeader: "Std. Plug",
    },
    specs: [
      {
        model: "BX-420 (Crescent)",
        dimensions: "560 × 830 × 1700 mm",
        capacityLabel: "180 kg",
        secondaryCapacity: "120 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "1200 W",
        cooling: "Water-Cooled (W)",
        extra: "10A Plug",
      },
      {
        model: "BX-500 (Crescent)",
        dimensions: "760 × 830 × 1870 mm",
        capacityLabel: "220 kg",
        secondaryCapacity: "200 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "1400 W",
        cooling: "Water-Cooled (W)",
        extra: "16A Plug",
      },
      {
        model: "BX-700 (Crescent)",
        dimensions: "760 × 830 × 1870 mm",
        capacityLabel: "300 kg",
        secondaryCapacity: "200 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "2000 W",
        cooling: "Water-Cooled (W)",
        extra: "16A Plug",
      },
      {
        model: "BX-1000 (Crescent)",
        dimensions: "760 × 830 × 1870 mm",
        capacityLabel: "430 kg",
        secondaryCapacity: "200 kg",
        voltage: "220V/50Hz (Custom opt.)",
        power: "2300 W",
        cooling: "Water-Cooled (W)",
        extra: "16A Plug",
      },
    ],
    specNote:
      "Water-cooled high-efficiency crescent series. Custom international power standards available on export orders.",
  },

  // 11. Under-Counter Commercial Refrigerator
  {
    slug: "commercial-undercounter-refrigerator",
    category: "horizontal-refrigeration",
    name: "Undercounter Commercial Refrigerator",
    subtitle: "Ventilated Air-Cooled Bar & Kitchen Chiller • 900 – 2000 mm",
    badge: "Blue LED Glass / Solid",
    summary:
      "Precision horizontal chiller available in 5 standard lengths (900 to 2,000 mm), featuring one-piece foam insulation, optional double-layer vacuum glass doors with interior LED lighting, and automatic condensate evaporation.",
    heroImage: "/images/products/fridge-horizontal-chiller.webp",
    gallery: [
      {
        src: "/images/products/fridge-horizontal-chiller.webp",
        alt: "BINCAN commercial under-counter refrigerator with illuminated glass doors",
        isCutout: true,
      },
      {
        src: "/images/products/fridge-horizontal-solid.webp",
        alt: "Solid stainless steel foam door option",
        isCutout: true,
      },
    ],
    capacityMetric: "150–480 L • 0°C~8°C",
    highlights: [
      "Available with solid stainless foam doors OR double-layer vacuum insulated glass doors with interior blue/white LED",
      "Visible digital microcomputer temperature display (0°C – 8°C) with automatic defogging & condensate evaporation",
      "One-piece high-pressure foam body delivers superior cold retention and structural rigidity",
      "Supports custom lengths, direct-cooling variants, and seamless integration into BINCAN water bar systems",
    ],
    applications: ["Coffee & Milk Tea Bars", "Commercial Prep Kitchens", "Cocktail Back Bars", "Bakery & Pastry Stations"],
    specColumns: {
      capacityHeader: "Usable Volume",
      secondaryHeader: "Temp. Range",
      extraHeader: "Refrigerant",
    },
    specs: [
      {
        model: "BC-900 Chiller",
        dimensions: "900 × 760 × 800 mm",
        capacityLabel: "150 L",
        secondaryCapacity: "0°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "330 W",
        cooling: "Air-Cooled",
        extra: "R134a / 10A",
      },
      {
        model: "BC-1200 Chiller",
        dimensions: "1200 × 760 × 800 mm",
        capacityLabel: "230 L",
        secondaryCapacity: "0°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "330 W",
        cooling: "Air-Cooled",
        extra: "R134a / 10A",
      },
      {
        model: "BC-1500 Chiller",
        dimensions: "1500 × 760 × 800 mm",
        capacityLabel: "320 L",
        secondaryCapacity: "0°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "330 W",
        cooling: "Air-Cooled",
        extra: "R134a / 10A",
      },
      {
        model: "BC-1800 Chiller",
        dimensions: "1800 × 760 × 800 mm",
        capacityLabel: "420 L",
        secondaryCapacity: "0°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "380 W",
        cooling: "Air-Cooled",
        extra: "R134a / 10A",
      },
      {
        model: "BC-2000 Chiller",
        dimensions: "2000 × 760 × 800 mm",
        capacityLabel: "480 L",
        secondaryCapacity: "0°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "395 W",
        cooling: "Air-Cooled",
        extra: "R134a / 10A",
      },
    ],
    specNote:
      "Standard depth 760 mm, height 800 mm. Custom dimensions, black powder-coated finish, and export voltage/refrigerant options available.",
    featured: true,
  },

  // 12. Under-Counter Commercial Freezer
  {
    slug: "commercial-undercounter-freezer",
    category: "horizontal-refrigeration",
    name: "Undercounter Commercial Freezer",
    subtitle: "Heavy-Duty Deep-Freeze Work Counter • 900 – 2000 mm",
    badge: "Deep Freeze",
    summary:
      "Fast pull-down horizontal commercial freezer with stainless foam doors, self-closing door hinges, and optional integrated ice-making + refrigeration/freezing modules.",
    heroImage: "/images/products/fridge-horizontal-freezer.webp",
    gallery: [
      {
        src: "/images/products/fridge-horizontal-freezer.webp",
        alt: "BINCAN under-counter commercial stainless steel freezer",
        isCutout: true,
      },
      {
        src: "/images/products/fridge-horizontal-solid.webp",
        alt: "BINCAN solid door stainless steel horizontal freezer cabinet",
        isCutout: true,
      },
    ],
    capacityMetric: "150–480 L • -18°C",
    highlights: [
      "Microcomputer digital temperature controller holds steady -8°C to -18°C deep-freeze storage",
      "Self-closing spring hinges automatically seal doors to prevent cold loss during rush service",
      "Heavy-duty stainless steel countertop serves directly as kitchen or beverage prep space",
      "Available as standard air-cooled, optional direct-cooled, or ice-maker + freezer integrated bar unit",
    ],
    applications: ["Frozen Fruit & Puree Storage", "Restaurant Cooklines", "Ice Cream & Dessert Bars", "Central Kitchens"],
    specColumns: {
      capacityHeader: "Usable Volume",
      secondaryHeader: "Temp. Range",
      extraHeader: "Refrigerant",
    },
    specs: [
      {
        model: "BF-900 Freezer",
        dimensions: "900 × 760 × 800 mm",
        capacityLabel: "150 L",
        secondaryCapacity: "-8°C ~ -18°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "330 W",
        cooling: "Air-Cooled",
        extra: "R404A / 10A",
      },
      {
        model: "BF-1200 Freezer",
        dimensions: "1200 × 760 × 800 mm",
        capacityLabel: "230 L",
        secondaryCapacity: "-8°C ~ -18°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "330 W",
        cooling: "Air-Cooled",
        extra: "R404A / 10A",
      },
      {
        model: "BF-1500 Freezer",
        dimensions: "1500 × 760 × 800 mm",
        capacityLabel: "320 L",
        secondaryCapacity: "-8°C ~ -18°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "390 W",
        cooling: "Air-Cooled",
        extra: "R404A / 10A",
      },
      {
        model: "BF-1800 Freezer",
        dimensions: "1800 × 760 × 800 mm",
        capacityLabel: "420 L",
        secondaryCapacity: "-8°C ~ -18°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "450 W",
        cooling: "Air-Cooled",
        extra: "R404A / 10A",
      },
      {
        model: "BF-2000 Freezer",
        dimensions: "2000 × 760 × 800 mm",
        capacityLabel: "480 L",
        secondaryCapacity: "-8°C ~ -18°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "500 W",
        cooling: "Air-Cooled",
        extra: "R404A / 10A",
      },
    ],
    specNote:
      "Custom sizes and direct-cooling models available on request. Export voltages & eco refrigerants supported.",
  },

  // 13. Dual-Temperature Chiller + Freezer
  {
    slug: "dual-temperature-undercounter-cabinet",
    category: "horizontal-refrigeration",
    name: "Dual Temp Chiller and Freezer Counter",
    subtitle: "Space-Saving Combined 0°C~8°C & -8°C~-18°C Cabinet",
    badge: "Dual-Zone",
    summary:
      "Combines independent chilled and deep-freeze compartments beneath a single stainless steel bar counter — ideal for compact urban cafes, tea stores, and restaurant lines.",
    heroImage: "/images/products/fridge-dual-temp.webp",
    gallery: [
      {
        src: "/images/products/fridge-dual-temp.webp",
        alt: "BINCAN dual-temperature refrigerator and freezer counter with overhead shelf",
        isCutout: true,
      },
    ],
    capacityMetric: "290–450 L • Dual Zone",
    highlights: [
      "Independent refrigeration (0°C~8°C) and freezing (-8°C~-18°C) zones in one compact footprint",
      "Branded low-noise, energy-efficient compressor with microcomputer thermal precision",
      "Adjustable interior shelving accommodates milk jugs, syrup bottles, and GN containers",
      "Tight magnetic door gaskets and thick stainless construction lock in cold air",
    ],
    applications: ["Compact Tea & Coffee Shops", "Food Trucks & Kiosks", "Bistros & Tapas Bars", "Boutique Bakeries"],
    specColumns: {
      capacityHeader: "Usable Volume",
      secondaryHeader: "Dual Temp.",
      extraHeader: "Refrigerant",
    },
    specs: [
      {
        model: "BD-1500 Dual-Temp",
        dimensions: "1500 × 760 × 800 mm",
        capacityLabel: "290 L",
        secondaryCapacity: "0°C~8°C / -8°C~-18°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "440 W",
        cooling: "Air-Cooled",
        extra: "R404A / 10A",
      },
      {
        model: "BD-1800 Dual-Temp",
        dimensions: "1800 × 760 × 800 mm",
        capacityLabel: "390 L",
        secondaryCapacity: "0°C~8°C / -8°C~-18°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "500 W",
        cooling: "Air-Cooled",
        extra: "R404A / 10A",
      },
      {
        model: "BD-2000 Dual-Temp",
        dimensions: "2000 × 760 × 800 mm",
        capacityLabel: "450 L",
        secondaryCapacity: "0°C~8°C / -8°C~-18°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "660 W",
        cooling: "Air-Cooled",
        extra: "R404A / 10A",
      },
    ],
    specNote:
      "Optional overhead gantry shelf, sink cutout, and export voltage available on request.",
  },

  // 14. Refrigerated Salad & Topping Prep Counter
  {
    slug: "refrigerated-salad-prep-counter",
    category: "horizontal-refrigeration",
    name: "Refrigerated Salad Prep Counter",
    subtitle: "Recessed GN Pan Top + Illuminated Under-Counter Chiller",
    badge: "Topping Station",
    summary:
      "Purpose-built for fruit tea shops, salad bars, and dessert stations with recessed chilled GN pan wells on top and a double-layer vacuum glass refrigerated base below.",
    heroImage: "/images/products/fridge-salad-prep.webp",
    gallery: [
      {
        src: "/images/products/fridge-salad-prep.webp",
        alt: "BINCAN refrigerated salad and fruit topping prep counter",
        isCutout: true,
      },
      {
        src: "/images/products/detail-salad-pans.webp",
        alt: "Chilled stainless steel GN topping pans recessed into countertop",
      },
    ],
    capacityMetric: "130–460 L • GN Rail",
    highlights: [
      "Countertop recessed GN pan wells keep fresh cut fruit, boba toppings, sauces, and salad ingredients chilled at arm's reach",
      "Double-layer vacuum glass doors with interior LED lighting provide instant visual stock checks",
      "Customizable with solid stainless foam doors, raised topping rails, and tailored counter lengths",
      "One-piece high-density foam cabinet delivers consistent 0°C~8°C air-cooled freshness",
    ],
    applications: ["Fruit Tea & Boba Stores", "Salad & Poke Bars", "Pizza & Sandwich Prep", "Gelato & Dessert Shops"],
    specColumns: {
      capacityHeader: "Usable Volume",
      secondaryHeader: "Temp. Range",
      extraHeader: "Refrigerant",
    },
    specs: [
      {
        model: "BS-900 Salad Prep",
        dimensions: "900 × 760 × 800 mm",
        capacityLabel: "130 L",
        secondaryCapacity: "0°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "360 W",
        cooling: "Air-Cooled",
        extra: "R134a / 10A",
      },
      {
        model: "BS-1200 Salad Prep",
        dimensions: "1200 × 760 × 800 mm",
        capacityLabel: "210 L",
        secondaryCapacity: "0°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "360 W",
        cooling: "Air-Cooled",
        extra: "R134a / 10A",
      },
      {
        model: "BS-1500 Salad Prep",
        dimensions: "1500 × 760 × 800 mm",
        capacityLabel: "300 L",
        secondaryCapacity: "0°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "360 W",
        cooling: "Air-Cooled",
        extra: "R134a / 10A",
      },
      {
        model: "BS-1800 Salad Prep",
        dimensions: "1800 × 760 × 800 mm",
        capacityLabel: "400 L",
        secondaryCapacity: "0°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "410 W",
        cooling: "Air-Cooled",
        extra: "R134a / 10A",
      },
      {
        model: "BS-2000 Salad Prep",
        dimensions: "2000 × 760 × 800 mm",
        capacityLabel: "460 L",
        secondaryCapacity: "0°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "426 W",
        cooling: "Air-Cooled",
        extra: "R134a / 10A",
      },
    ],
    specNote:
      "GN pan layout and raised topping hood customizable to order. Export voltage options available.",
  },

  // 15. Upright Vertical Refrigerator / Freezer (2/4/6-Door)
  {
    slug: "upright-commercial-refrigerator-freezer",
    category: "vertical-refrigeration",
    name: "Upright Commercial Refrigerator and Freezer",
    subtitle: "High-Volume Reach-In Kitchen Storage • Eco R290 Refrigerant",
    badge: "Eco R290",
    summary:
      "High-capacity vertical stainless steel reach-in cabinets configurable as full chiller, full freezer, or dual-temperature storage — with rounded sanitary interior corners and all-copper tube evaporators.",
    heroImage: "/images/products/fridge-vertical-4door.webp",
    gallery: [
      {
        src: "/images/products/fridge-vertical-4door.webp",
        alt: "BINCAN four-door upright commercial stainless steel refrigerator",
        isCutout: true,
      },
    ],
    capacityMetric: "460–1,350 L • R290",
    highlights: [
      "Environmentally friendly R290 hydrocarbon refrigerant with fast pull-down and low energy consumption",
      "Configurable as Chiller (2°C~8°C), Freezer (-5°C~-18°C), or Dual-Temp, with optional bakery tray slides",
      "Food-grade stainless steel interior & exterior with coved rounded corners for fast hygienic cleaning",
      "Ergonomic full-height recessed door handles and precise digital microcomputer temperature control",
      "All-copper tube evaporator ensures long-term corrosion resistance and stable heavy-duty cooling",
    ],
    applications: ["Hotel & Restaurant Kitchens", "Central Food Commissaries", "Bakeries & Patisseries", "Institutional Catering"],
    specColumns: {
      capacityHeader: "Usable Volume",
      secondaryHeader: "Temp. Range",
      extraHeader: "Refrigerant",
    },
    specs: [
      {
        model: "2-Door Upright Chiller",
        dimensions: "700 × 760 × 2000 mm",
        capacityLabel: "460 L",
        secondaryCapacity: "2°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "400 W",
        cooling: "Air-Cooled",
        extra: "R290",
      },
      {
        model: "2-Door Upright Freezer",
        dimensions: "700 × 760 × 2000 mm",
        capacityLabel: "460 L",
        secondaryCapacity: "-5°C ~ -18°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "400 W",
        cooling: "Air-Cooled",
        extra: "R290",
      },
      {
        model: "4-Door Upright Chiller",
        dimensions: "1200 × 760 × 2000 mm",
        capacityLabel: "860 L",
        secondaryCapacity: "2°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "690 W",
        cooling: "Air-Cooled",
        extra: "R290",
      },
      {
        model: "4-Door Upright Freezer",
        dimensions: "1200 × 760 × 2000 mm",
        capacityLabel: "860 L",
        secondaryCapacity: "-5°C ~ -18°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "690 W",
        cooling: "Air-Cooled",
        extra: "R290",
      },
      {
        model: "6-Door Upright Chiller",
        dimensions: "1800 × 760 × 2000 mm",
        capacityLabel: "1350 L",
        secondaryCapacity: "2°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "900 W",
        cooling: "Air-Cooled",
        extra: "R290",
      },
      {
        model: "6-Door Upright Freezer",
        dimensions: "1800 × 760 × 2000 mm",
        capacityLabel: "1350 L",
        secondaryCapacity: "-5°C ~ -18°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "900 W",
        cooling: "Air-Cooled",
        extra: "R290",
      },
    ],
    specNote:
      "Dual-temperature (chiller + freezer) and direct-cooling configurations available on custom order.",
    featured: true,
  },

  // 16. Fruit & Beverage Display Cabinets
  {
    slug: "fruit-beverage-display-cabinet",
    category: "display-cabinets",
    name: "Fruit Display Cabinets",
    subtitle: "93% High-Clarity Electronic Anti-Fog Tempered Glass",
    badge: "Front-of-House Showcase",
    summary:
      "Showcase fresh fruits, artisanal pastries, and bottled beverages with crystal-clear heated anti-fog double vacuum glass, ultra-quiet operation, and warm display lighting.",
    heroImage: "/images/products/display-floor-fruit.webp",
    gallery: [
      {
        src: "/images/products/display-floor-fruit.webp",
        alt: "BINCAN floor-standing refrigerated fruit and pastry display cabinet",
        isCutout: true,
      },
      {
        src: "/images/products/display-countertop-fruit.webp",
        alt: "BINCAN countertop refrigerated fruit display showcase",
        isCutout: true,
      },
    ],
    capacityMetric: "125–512 L • 2°C~8°C",
    highlights: [
      "Tempered safety-coated electronic anti-fog double vacuum glass prevents condensation in humid storefronts",
      "93% optical clarity paired with warm LED shelf lighting enhances fresh fruit and pastry visual appeal",
      "Whisper-quiet front-of-house acoustic engineering keeps customer seating areas peaceful",
      "Choice of minimalist Matte Black or Glacier White base finishes in 900 / 1200 / 1500 mm widths",
    ],
    applications: ["Fresh Fruit Tea Flagships", "Specialty Cafes & Bakeries", "Juice Bars", "Grab-and-Go Delis"],
    specColumns: {
      capacityHeader: "Usable Volume",
      secondaryHeader: "Temp. Range",
      extraHeader: "Mounting",
    },
    specs: [
      {
        model: "Countertop 900",
        dimensions: "900 × 500 × 780 mm",
        capacityLabel: "125 L",
        secondaryCapacity: "2°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "190 W",
        cooling: "Air-Cooled",
        extra: "Countertop",
      },
      {
        model: "Countertop 1200",
        dimensions: "1200 × 500 × 780 mm",
        capacityLabel: "185 L",
        secondaryCapacity: "2°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "220 W",
        cooling: "Air-Cooled",
        extra: "Countertop",
      },
      {
        model: "Countertop 1500",
        dimensions: "1500 × 500 × 780 mm",
        capacityLabel: "238 L",
        secondaryCapacity: "2°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "250 W",
        cooling: "Air-Cooled",
        extra: "Countertop",
      },
      {
        model: "Floor-Standing 900",
        dimensions: "900 × 660 × 1200 mm",
        capacityLabel: "380 L",
        secondaryCapacity: "2°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "450 W",
        cooling: "Air-Cooled",
        extra: "Floor Base",
      },
      {
        model: "Floor-Standing 1200",
        dimensions: "1200 × 660 × 1200 mm",
        capacityLabel: "400 L",
        secondaryCapacity: "2°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "480 W",
        cooling: "Air-Cooled",
        extra: "Floor Base",
      },
      {
        model: "Floor-Standing 1500",
        dimensions: "1500 × 660 × 1200 mm",
        capacityLabel: "512 L",
        secondaryCapacity: "2°C ~ 8°C",
        voltage: "220V/50Hz (Custom opt.)",
        power: "660 W",
        cooling: "Air-Cooled",
        extra: "Floor Base",
      },
    ],
    specNote:
      "Available with white or black base finishes. Custom export voltage configurations supported.",
  },

  // 17. Commercial Stainless Steel Bar Workbench
  {
    slug: "custom-stainless-steel-bar-workbench",
    category: "stainless-workbenches",
    name: "Custom Stainless Steel Bar Workbench",
    subtitle: "Dual Sink + Insulated Ice Well + Glass Rinser + Tea Barrel Shelf",
    badge: "Non-Standard Custom",
    summary:
      "Precision-fabricated 304 stainless steel commercial beverage workbenches engineered around fast barista and tearista ergonomics — with rear square plumbing channels for hassle-free store hookups.",
    heroImage: "/images/products/workbench-silver.webp",
    gallery: [
      {
        src: "/images/products/workbench-silver.webp",
        alt: "BINCAN brushed stainless steel beverage bar workbench",
        isCutout: true,
      },
      {
        src: "/images/products/workbench-black.webp",
        alt: "BINCAN matte black commercial water bar workbench",
        isCutout: true,
      },
      {
        src: "/images/products/detail-bar-icebin.webp",
        alt: "Recessed ice bin and dual commercial faucets",
      },
      {
        src: "/images/products/detail-glass-rinser.webp",
        alt: "Integrated high-pressure pitcher and glass rinser",
      },
    ],
    capacityMetric: "100% Custom Sizing",
    highlights: [
      "Rear square water-inlet & drainage access channel eliminates alignment conflicts with existing store plumbing",
      "Integrated dual wash sinks, insulated ice well, high-pressure pitcher/glass rinser, and overhead tea barrel shelf",
      "Ergonomic cutouts ready for water boilers, fructose dispensers, tea brewers, blenders, and shaker stations",
      "Available in classic Brushed 304 Stainless Steel or architectural Matte Black finish",
      "Full 3D store bar layout engineering & non-standard millimeter-accurate fabrication",
    ],
    applications: ["Milk Tea & Fruit Tea Chains", "Specialty Coffee Shops", "Cocktail Bars", "Hotel Beverage Stations"],
    specColumns: {
      capacityHeader: "Configuration",
      secondaryHeader: "Finish Options",
      extraHeader: "Customization",
    },
    specs: [
      {
        model: "Compact Bar Table (1500)",
        dimensions: "1500 × 760 × 800 mm",
        capacityLabel: "Sink + Ice Well + Prep",
        secondaryCapacity: "304 SS / Matte Black",
        voltage: "Non-Electric / Aux Ports",
        power: "N/A",
        cooling: "Insulated Ice Trough",
        extra: "Custom Layout",
      },
      {
        model: "Standard Water Bar (1800)",
        dimensions: "1800 × 760 × 800 mm",
        capacityLabel: "Dual Sink + Ice Well + Rack",
        secondaryCapacity: "304 SS / Matte Black",
        voltage: "Non-Electric / Aux Ports",
        power: "N/A",
        cooling: "Insulated Ice Trough",
        extra: "Custom Layout",
      },
      {
        model: "Flagship Tea Bar (2000+)",
        dimensions: "2000 × 800 × 800 mm+",
        capacityLabel: "Dual Sink + 15 GN Pans + Rinser",
        secondaryCapacity: "304 SS / Matte Black",
        voltage: "Non-Electric / Aux Ports",
        power: "N/A",
        cooling: "Insulated Ice Trough",
        extra: "Full Store CAD",
      },
    ],
    specNote:
      "Every workbench is fabricated to your floor plan. Pair with BINCAN ice makers and under-counter refrigeration for a unified turnkey bar line.",
    featured: true,
  },
];

export function getProductBySlug(slug: string): ProductSeries | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategoryId): ProductSeries[] {
  return PRODUCTS.filter((p) => p.category === category);
}

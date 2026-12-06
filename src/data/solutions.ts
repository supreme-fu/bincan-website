export interface IceShapeProfile {
  id: string;
  code: string;
  name: string;
  dimensions: string;
  weight: string;
  moisture: string;
  bestFor: string;
  description: string;
  image: string;
}

export interface TurnkeyBarSystem {
  id: string;
  length: string;
  name: string;
  targetStore: string;
  summary: string;
  image: string;
  modules: {
    code: string;
    name: string;
    dimensions: string;
  }[];
  capabilities: string[];
}

export interface StoreInstallationCase {
  id: string;
  title: string;
  category: string;
  highlights: string;
  image: string;
}

export const ICE_SHAPE_PROFILES: IceShapeProfile[] = [
  {
    id: "half-square",
    code: "S",
    name: "Half-Square Ice",
    dimensions: "13 × 30 × 22 mm",
    weight: "8 g",
    moisture: "2%",
    bestFor: "Seafood Preservation & Fast-Blend Cold Drinks",
    description:
      "High surface-to-volume ratio packs tightly around fresh seafood displays and blends smoothly without straining commercial blenders.",
    image: "/images/applications/ice-half-square.webp",
  },
  {
    id: "square",
    code: "M",
    name: "Standard Square Cube",
    dimensions: "22 × 22 × 22 mm",
    weight: "10 g",
    moisture: "2%",
    bestFor: "Bubble Tea, Smoothies, Iced Coffee & Soft Drinks",
    description:
      "Our most versatile crystal-clear flow-water cube. Balanced melt rate cools beverages rapidly while keeping flavor crisp and undiluted.",
    image: "/images/applications/ice-standard-square.webp",
  },
  {
    id: "large-square",
    code: "L",
    name: "Large Square Cube",
    dimensions: "40 × 40 × 22 mm",
    weight: "20 g",
    moisture: "2%",
    bestFor: "Craft Beer, Spirits, Cocktail Buckets & Bars",
    description:
      "Dense, heavy-weight hexahedral crystal ice engineered for slow dilution in beer chill buckets, spirits on the rocks, and hospitality lounges.",
    image: "/images/applications/ice-large-square.webp",
  },
  {
    id: "crescent",
    code: "C",
    name: "Crescent (Moon) Ice",
    dimensions: "35×30×10 / 40×35×10 mm",
    weight: "10 g",
    moisture: "2%",
    bestFor: "Specialty Cocktails, Premium Tea & Splash-Free Pours",
    description:
      "Hard, bubble-free curved crescent ice never clumps in the bin, maximizes liquid contact area, and delivers refined visual clarity in glass.",
    image: "/images/products/detail-crescent-ice.webp",
  },
];

export const TURNKEY_BAR_SYSTEMS: TurnkeyBarSystem[] = [
  {
    id: "3m-water-bar",
    length: "3.0 m",
    name: "3.0 m Water Bar System",
    targetStore: "Compact Tea Shops and Coffee Kiosks",
    summary:
      "Two-module bar pairing a stainless steel water bar workbench (dual sinks, ice trough, tea barrel rack, 15 GN pans) with a split cube ice maker.",
    image: "/images/solutions/bar-3m-water.webp",
    modules: [
      { code: "A", name: "Stainless Water Bar Workbench", dimensions: "2000 × 800 × 800 mm" },
      { code: "B", name: "Modular Split Ice Maker", dimensions: "765 × 830 × 1650 mm" },
    ],
    capabilities: [
      "Dual wash sinks and insulated ice trough",
      "Overhead tea barrel rack and 15 chilled GN topping pans",
      "Space ready for tea brewer and fructose dispenser",
      "High-volume split ice supply right beside the counter",
    ],
  },
  {
    id: "3.5m-tea-bar",
    length: "3.5 m",
    name: "3.5 m Tea Bar System",
    targetStore: "Small to Medium Bubble Tea Stores",
    summary:
      "Three-module beverage line combining an illuminated blue LED undercounter fridge, custom stainless water bar, and modular ice maker.",
    image: "/images/solutions/bar-35m-tea.webp",
    modules: [
      { code: "A", name: "LED Glass Undercounter Chiller", dimensions: "1200 × 760 × 800 mm" },
      { code: "B", name: "Stainless Water Bar Workbench", dimensions: "1500 × 760 × 800 mm" },
      { code: "C", name: "Modular Split Ice Maker", dimensions: "765 × 830 × 1650 mm" },
    ],
    capabilities: [
      "Cold storage for milk, syrups, and fresh fruit",
      "Integrated washing, ice scooping, and prep zones",
      "Ergonomic step-free barista workflow",
      "Custom door styles and dimensions available",
    ],
  },
  {
    id: "4m-coffee-bar",
    length: "4.0 m",
    name: "4.0 m Coffee Bar System",
    targetStore: "Specialty Coffee Shops and Cafes",
    summary:
      "Built for espresso and cold brew programs, uniting a bar counter ice maker, illuminated milk chiller, and custom coffee bar table.",
    image: "/images/solutions/bar-4m-coffee.webp",
    modules: [
      { code: "A", name: "Integrated Bar Ice Maker", dimensions: "1200 × 760 × 800 mm" },
      { code: "B", name: "LED Glass Undercounter Chiller", dimensions: "1200 × 760 × 800 mm" },
      { code: "C", name: "Custom Coffee Bar Counter", dimensions: "1500 × 760 × 800 mm" },
    ],
    capabilities: [
      "Flush top workspace for espresso machines and grinders",
      "Dedicated milk refrigeration with front exhaust ice making",
      "Integrated glass rinser, sink, and waste disposal chute",
      "Clean customer-facing elevation",
    ],
  },
  {
    id: "5.3m-flagship-bar",
    length: "5.3 m",
    name: "5.3 m Flagship Tea Bar",
    targetStore: "High-Volume Chain Flagship Stores",
    summary:
      "Complete 4-zone beverage line uniting a refrigerated salad prep counter, flagship water bar, dedicated freezer, and split ice maker.",
    image: "/images/solutions/bar-53m-flagship.webp",
    modules: [
      { code: "A", name: "LED Salad Prep Counter", dimensions: "1500 × 760 × 800 mm" },
      { code: "B", name: "Flagship Water Bar Workbench", dimensions: "1800 × 760 × 800 mm" },
      { code: "C", name: "Undercounter Freezer", dimensions: "1200 × 760 × 800 mm" },
      { code: "D", name: "Modular Split Ice Maker", dimensions: "765 × 830 × 1650 mm" },
    ],
    capabilities: [
      "Full chilled, frozen, and ice-making cold chain in one line",
      "Supports 3 to 4 simultaneous baristas during peak rush",
      "Dedicated GN fruit rail and deep-freeze puree storage",
      "Standardizable across multi-store franchise rollouts",
    ],
  },
];

export const STORE_INSTALLATION_CASES: StoreInstallationCase[] = [
  {
    id: "case-1",
    title: "Beverage Prep Commissary",
    category: "Turnkey Bar Line",
    highlights: "Custom U-shape 304 stainless steel water bar, split cube ice maker, and chillers",
    image: "/images/cases/case-1-flagship-bar.webp",
  },
  {
    id: "case-2",
    title: "Coffee Roastery Bar",
    category: "Coffee Chain",
    highlights: "Flush brushed stainless refrigeration line and barista water station",
    image: "/images/cases/case-2-coffee-counter.webp",
  },
  {
    id: "case-3",
    title: "Boutique Tea Counter",
    category: "Custom Fabrication",
    highlights: "Precision-fitted undercounter chillers and recessed bar sink module",
    image: "/images/cases/case-3-tea-station.webp",
  },
  {
    id: "case-4",
    title: "Matte Black Espresso Bar",
    category: "Architectural Black",
    highlights: "Custom powder-coated black commercial counters with espresso integration",
    image: "/images/cases/case-4-espresso-bar.webp",
  },
  {
    id: "case-5",
    title: "Artisanal Fruit Tea Shop",
    category: "Compact Urban Store",
    highlights: "Space-optimized refrigeration counter, recessed GN pans, and integrated water bar",
    image: "/images/cases/case-5-beverage-prep.webp",
  },
  {
    id: "case-6",
    title: "Restaurant Beverage Bay",
    category: "Hospitality Kitchen",
    highlights: "High-capacity stainless steel prep line, twin sinks, and built-in ice storage",
    image: "/images/cases/case-7-custom-line.webp",
  },
];

export const AFTER_SALES_TRACK_RECORD = {
  periodLabel: "6-Year Field Service Data",
  summary:
    "Based on 6 years of factory after-sales tracking across 283 total service records, backed by dedicated spare parts inventory, dealer installation training, and preventive maintenance guides.",
  metrics: [
    {
      value: "9,000+",
      label: "Ice Machines Sold",
      detail: "Tracked commercial fleet over 6 years",
    },
    {
      value: "3.1%",
      label: "6-Year Failure Rate",
      detail: "96.9% trouble-free commercial operation",
    },
    {
      value: "61",
      label: "In-Warranty Cases",
      detail: "Under 0.7% warranty claim rate in 6 years",
    },
    {
      value: "283",
      label: "Total Service Records",
      detail: "61 in-warranty, 222 out-of-warranty cases",
    },
  ],
} as const;

export const ENGINEERING_PILLARS = [
  {
    metric: "40°C",
    title: "Tropicalized Cooling",
    description:
      "Internal-thread copper condensers paired with German EBM ultra-quiet fans keep ice output stable even in 40°C kitchens.",
  },
  {
    metric: "304 SS",
    title: "Lianzhong 304 Stainless",
    description:
      "Anti-corrosion food-grade 304 stainless steel formed with imported CNC machinery at 99% precision.",
  },
  {
    metric: "+25%",
    title: "Higher Ice Output",
    description:
      "Oversized copper-nickel evaporators and branded compressors raise capacity 17% to 25% while saving energy.",
  },
  {
    metric: "Ready",
    title: "Spare Parts and Training",
    description:
      "Stocked switches, PCBs, and water pumps plus standardized installation and maintenance guides cut downtime.",
  },
] as const;

export const PROJECT_WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Layout Consultation",
    description:
      "Share your daily volume, floor plan, and local electrical standard. Our team prepares your equipment list and bar layout.",
  },
  {
    step: "02",
    title: "CNC Manufacturing",
    description:
      "Built in our Guangzhou plant with imported CNC punching, bending, CFC-free foaming, and full run-in testing.",
  },
  {
    step: "03",
    title: "Global Shipping",
    description:
      "Reinforced export crating with coordinated sea or air freight forwarding worldwide.",
  },
  {
    step: "04",
    title: "Setup Support",
    description:
      "English installation manuals, plumbing and electrical prep guides, and remote video commissioning.",
  },
  {
    step: "05",
    title: "Factory Warranty",
    description:
      "2 Year full machine and 5 Year compressor coverage with direct factory troubleshooting and spare parts dispatch.",
  },
] as const;

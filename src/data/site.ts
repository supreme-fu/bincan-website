export const SITE_CONFIG = {
  brandName: "BINCAN",
  companyLegalName: "Guangzhou Bincan Refrigeration Equipment Co., Ltd.",
  tagline: "Precision Commercial Ice & Cold-Chain Systems",
  foundedYear: 2014,
  domain: "https://www.bxmaker.com",
  contact: {
    // Update these single-source fields whenever contact details change
    phone: "+86 131 1276 6692",
    phoneHref: "tel:+8613112766692",
    email: "bincan_ice_maker@163.com",
    whatsapp: "8613112766692",
    whatsappDisplay: "+86 131 1276 6692",
    whatsappContactName: "YuNan Huang • BINCAN Ice Machine Factory",
    whatsappUrl: "https://wa.me/8613112766692",
    whatsappQrImage: "/images/brand/whatsapp-qr.webp",
    address:
      "No. 7 Songzhuang Road, Liantang Village, Xinhua Street, Huadu District, Guangzhou, Guangdong, China",
    cityRegion: "Guangzhou, China",
    workingHours: "Mon – Sat, 08:30 – 18:00 (GMT+8)",
    // Optional: set a Formspree / Cloudflare Worker / webhook endpoint to receive live form POSTs
    inquiryWebhookUrl: "",
  },
  social: {
    facebook: "https://www.facebook.com/share/1NTMK5ySTR/?mibextid=wwXIfr",
  },
  warranty: {
    fullMachineYears: 2,
    compressorYears: 5,
    summary: "2-Year Full Machine Warranty & 5-Year Compressor Warranty",
  },
  exportCapabilities: {
    voltages: [
      "220V / 50Hz (Standard)",
      "110V / 60Hz (North America / Japan)",
      "220V / 60Hz (Middle East / Americas / Korea)",
      "380V / 3-Phase (High-Capacity Industrial)",
    ],
    coolingOptions: ["Air-Cooled (A)", "Water-Cooled (W)"],
    oemOdm: "Full OEM / ODM branding, custom bar dimensions & non-standard fabrication",
  },
} as const;

export const COMPANY_STATS = [
  {
    value: "2014",
    label: "Established in Guangzhou",
    detail: "Integrated R&D, CNC manufacturing, sales & global after-sales",
  },
  {
    value: "1,000+",
    label: "Global F&B Stores Served",
    detail: "Trusted by restaurants, tea & coffee chains, and hospitality bars worldwide",
  },
  {
    value: "36–850 kg",
    label: "24h Ice Output Range",
    detail: "From compact under-counter bar units to edible ice factories",
  },
  {
    value: "2 Yr / 5 Yr",
    label: "Warranty Protection",
    detail: "2-year full machine coverage & 5-year compressor warranty",
  },
] as const;

export const CORE_VALUES = [
  {
    title: "Pragmatic",
    description:
      "Engineered around real commercial kitchen and beverage bar workflows — zero unnecessary gimmicks, built for daily heavy duty.",
  },
  {
    title: "Innovative",
    description:
      "Continuous R&D in copper-nickel evaporators, front-exhaust bar integration, and intelligent microcomputer thermal controls.",
  },
  {
    title: "Efficient",
    description:
      "Oversized heat-exchange surfaces and premium global compressors boost ice output by 17–25% while cutting power and water waste.",
  },
  {
    title: "Tailored",
    description:
      "One-stop non-standard fabrication for chain stores, coffee bars, tea brands, and hospitality layouts to the exact millimeter.",
  },
  {
    title: "Practical",
    description:
      "Tool-free 2-second removable front doors, rounded hygienic stainless steel interiors, and easy-clean drainage reduce operating labor.",
  },
] as const;

export const GLOBAL_FAQS = [
  {
    question: "Can BINCAN machines be customized for 110V/60Hz or other international power standards?",
    answer:
      "Yes. While our standard catalog specifications are listed at 220V/50Hz (and 380V/50Hz for industrial BX-1900 units), we manufacture export-configured machines for 110V/60Hz, 220V/60Hz, and regional plug standards worldwide. Share your destination country and electrical requirements when requesting a quote.",
  },
  {
    question: "What warranty and global after-sales support does BINCAN provide?",
    answer:
      "Every BINCAN commercial machine is backed by a 2-Year Full Machine Warranty and a 5-Year Compressor Warranty. For international partners, our engineering team provides remote diagnostic guidance, wiring/service documentation, and fast dispatch of genuine replacement parts.",
  },
  {
    question: "Do you offer OEM/ODM branding and custom stainless steel bar fabrication?",
    answer:
      "Yes. We serve beverage chains, hospitality groups, and regional distributors with full OEM/ODM services — including custom logos, exterior finishes (brushed 304 stainless steel or matte black), glass or foam door options, and bespoke stainless steel water bar systems engineered to your store floor plan.",
  },
  {
    question: "How do I choose between Air-Cooled (A) and Water-Cooled (W) ice makers?",
    answer:
      "Air-cooled units are the most common choice for cafes, restaurants, and bars due to simpler plumbing and lower water usage; our German EBM fans and internal-thread copper condensers run reliably even at 40°C ambient temperatures. Water-cooled models use pressure-regulated valves to save resources and excel in enclosed, high-heat, or poor-ventilation kitchens.",
  },
  {
    question: "What information should I provide to receive an accurate factory quotation?",
    answer:
      "To prepare a fast and accurate quotation, let us know: (1) your target product series or required daily ice capacity (kg/24h), (2) preferred ice shape (Half-Square, Square, Large Square, or Crescent), (3) destination country & local voltage/frequency, (4) order quantity, and (5) any custom bar counter dimensions if you need a turnkey layout.",
  },
  {
    question: "What is your Minimum Order Quantity (MOQ) and can I mix equipment in one shipment?",
    answer:
      "We support sample orders for qualified B2B buyers and distributors, as well as mixed-container procurement combining ice makers, horizontal/vertical refrigeration, fruit display cabinets, and custom stainless steel workbenches from a single factory source.",
  },
] as const;

export type BuildCategory = "Solar" | "Inverters" | "Electrical" | "Commercial";

export interface EngineeringBuild {
  slug: string;
  title: string;
  role: string;
  location: string;
  category: BuildCategory;
  year: string;
  image: string;
  inverterSpec: string;
  storageSpec: string;
  solarSpec: string;
  outcomeMetric: string;
  summary: string;
  constraints: string;
  engineeringDecisions: string;
  measuredResult: string;
  hardwareStack: string[];
  commissioningChecks: string[];
}

export interface EngineeringDiscipline {
  id: string;
  title: string;
  summary: string;
  focusPoints: string[];
  standardsTag: string;
}

export interface CareerMilestone {
  period: string;
  role: string;
  organization: string;
  summary: string;
  highlights: string[];
}

export interface ApplianceItem {
  id: string;
  name: string;
  watts: number;
  category: "Base Load" | "Cooling & Motor" | "Workstation";
  defaultQty: number;
}

export const PROFILE = {
  name: "Engr. Aderoju",
  fullName: "Engr. Aderoju Oluwatosin Olawuyi",
  title: "Electrical & Solar Systems Engineer",
  subtitle: "Founder & CEO · Aderoju Energy Systems LTD",
  location: "New Garage, Ibadan · Lagos & Southwest Nigeria",
  bio: "Professionally trained electrical engineer and Founder of Aderoju Energy Systems LTD. Since 2018, I have designed and commissioned hybrid, off-grid, and on-grid solar plants, lithium and tubular inverter systems, switchboard upgrades, and smart electrical installations across Ibadan, Lagos, Ogbomoso, and Abeokuta.",
  extendedBio:
    "My engineering practice began as Aderoju Electrical/Mechanical Contractor, delivering precision residential and commercial electrical installations. Through steady field work and innovation since 2018, that foundation evolved into Aderoju Energy Systems LTD, expanding from conventional conduit wiring and switchboard engineering into advanced hybrid solar, lithium storage, smart home lighting, solar water pumping, and automatic changeover systems.",
  email: "aomecontractors@gmail.com",
  phone: "+234 813 546 3210",
  whatsappNumber: "2348135463210",
  linkedinUrl: "https://www.aderojuenergy.com/about",
  companyName: "Aderoju Energy Systems LTD",
  companyUrl: "https://www.aderojuenergy.com/",
};

export const METRICS = [
  { value: "420+ kW", label: "Solar Capacity Commissioned" },
  { value: "160+", label: "Systems Designed & Built" },
  { value: "8+ Years", label: "Electrical & Solar Practice (Since 2018)" },
  { value: "< 2 Ω", label: "Target Earth Resistance" },
];

export const DISCIPLINES: EngineeringDiscipline[] = [
  {
    id: "hybrid-solar",
    title: "Hybrid Solar Architecture",
    summary:
      "End-to-end PV string sizing, MPPT matching, rooftop rail layout, and dual-source grid or generator integration.",
    focusPoints: [
      "Roof orientation & shading analysis before panel layout",
      "String voltage headroom matched to MPPT operating windows",
      "Class-II DC surge protection & rotary isolators on every string",
    ],
    standardsTag: "IEC 62548 · DUAL MPPT",
  },
  {
    id: "lithium-storage",
    title: "LiFePO4 Storage & BMS Integration",
    summary:
      "Battery bank architecture engineered for deep cycle longevity, closed-loop BMS communication, and safe DC bus distribution.",
    focusPoints: [
      "48V LiFePO4 bank sizing based on measured night autonomy",
      "Closed-loop CAN/RS485 BMS calibration with hybrid inverters",
      "Balanced copper busbars & properly rated DC MCCB protection",
    ],
    standardsTag: "48V BUS · CLOSED-LOOP BMS",
  },
  {
    id: "three-phase-electrical",
    title: "Three-Phase Distribution & Protection",
    summary:
      "Clean panel builds, phase load balancing, RCBO selectivity, copper earthing, and full as-built circuit documentation.",
    focusPoints: [
      "Ferruled conductors & torque-verified busbar terminations",
      "Neutral current reduction through active R/Y/B phase balancing",
      "Dedicated earth pits tested with earth loop impedance meters",
    ],
    standardsTag: "IEC 60364 · COREN / NEMSA",
  },
  {
    id: "diagnostics",
    title: "Load Diagnostics & Commissioning",
    summary:
      "Clamp-meter load profiling, thermal inspection of legacy boards, and rescuing undersized or poorly wired installations.",
    focusPoints: [
      "Peak & surge current profiling for inverter ACs and pumps",
      "Thermal imaging & voltage-drop tracing on AC/DC feeders",
      "Structured handover schedules and breaker directories",
    ],
    standardsTag: "THERMAL + CLAMP AUDIT",
  },
];

export const BUILDS: EngineeringBuild[] = [
  {
    slug: "lekki-10kva-hybrid-plant",
    title: "10 kVA Dual-Inverter Residential Hybrid Plant",
    role: "Lead Design & Commissioning",
    location: "Lekki Phase 1, Lagos",
    category: "Solar",
    year: "2026",
    image: "./images/hero-inverter-wall.jpg",
    inverterSpec: "10 kVA Hybrid",
    storageSpec: "15.36 kWh LiFePO4",
    solarSpec: "12 × 550W (6.6 kWp)",
    outcomeMetric: "82% less diesel runtime",
    summary:
      "Designed and commissioned a symmetrical dual-inverter and lithium wall build to take a 5-bedroom duplex off daily diesel generation.",
    constraints:
      "Utility room space was tight, estate grid voltage swung wildly between 165V and 255V, and the homeowner needed two 1.5 HP inverter ACs running overnight without tripping.",
    engineeringDecisions:
      "Split the PV array into two balanced 6-panel MPPT strings for afternoon shading tolerance, stacked three 5.12 kWh 48V LiFePO4 modules with closed-loop BMS communication, and isolated non-essential water heaters on a separate grid-only sub-board.",
    measuredResult:
      "Diesel generator runtime dropped by 82% over the first 60 days. Full overnight autonomy held across two ACs, freezer, lighting, and home network with zero voltage-related appliance faults.",
    hardwareStack: [
      "10 kVA Dual-MPPT Hybrid Inverter",
      "3 × 5.12 kWh 48V LiFePO4 Wall Modules",
      "12 × 550W Half-Cut Monocrystalline Panels",
      "Schneider AC/DC Class-II SPD & Rotary Isolators",
    ],
    commissioningChecks: [
      "Laser-leveled PVC trunking and separated AC/DC cable pathways",
      "Earth resistance measured at 1.4 Ω before energizing",
      "Full engraved breaker directory mounted inside sub-board",
    ],
  },
  {
    slug: "ikeja-clinic-15kva-three-phase",
    title: "15 kVA Three-Phase Medical Clinic Solar Build",
    role: "Principal Systems Engineer",
    location: "Ikeja GRA, Lagos",
    category: "Commercial",
    year: "2026",
    image: "./images/project-rooftop-solar.jpg",
    inverterSpec: "15 kVA 3-Phase",
    storageSpec: "20.48 kWh LiFePO4",
    solarSpec: "18 × 550W (9.9 kWp)",
    outcomeMetric: "0 lab resets in 8 months",
    summary:
      "Engineered a three-phase UPS-grade hybrid solar installation powering sensitive hematology analyzers and vaccine cold storage.",
    constraints:
      "Manual generator changeovers caused 4-second power dropouts that forced diagnostic analyzers to recalibrate mid-run, costing lab time and reagents.",
    engineeringDecisions:
      "Specified a 15 kVA three-phase hybrid platform with 10ms transfer time, separated medical analyzers onto a clean-earth sub-distribution panel, and mounted 9.9 kWp of monocrystalline panels on corrosion-resistant anodized rails.",
    measuredResult:
      "Zero unplanned equipment restarts across eight months of clinic operation and a 68% cut in daytime diesel consumption.",
    hardwareStack: [
      "15 kVA Three-Phase Hybrid Inverter",
      "20.48 kWh Rack-Mounted LiFePO4 Storage",
      "18 × 550W Tier-1 Solar Modules",
      "ABB Three-Phase Automatic Changeover & Surge Arrestors",
    ],
    commissioningChecks: [
      "EPDM-flashed roof penetrations pressure-checked for heavy rain",
      "Isolated medical-equipment RCBO circuit schedule",
      "Cloud telemetry configured for daily PV yield tracking",
    ],
  },
  {
    slug: "vi-three-phase-board-rebuild",
    title: "Corporate Floor Three-Phase Distribution Rebuild",
    role: "Lead Electrical Engineer",
    location: "Victoria Island, Lagos",
    category: "Electrical",
    year: "2025",
    image: "./images/project-db-wiring.jpg",
    inverterSpec: "100A 3-Phase Main",
    storageSpec: "40kA Surge + Earth",
    solarSpec: "24 Labeled Circuits",
    outcomeMetric: "74% lower neutral current",
    summary:
      "Stripped, re-dressed, and rebalanced an overloaded legacy three-phase distribution board for a 4,200 sq ft commercial floor.",
    constraints:
      "Unlabeled circuits, heat-stressed neutral lugs, and heavy phase imbalance triggered nuisance breaker trips whenever office AC units cycled on.",
    engineeringDecisions:
      "Rebuilt the 36-way board from scratch with Schneider DIN-rail breakers, insulated bootlace ferrules on every conductor, Type-2 surge arrestors, and redistributed single-phase office circuits across R, Y, and B phases.",
    measuredResult:
      "Eliminated daily breaker trips, reduced measured neutral current by 74%, and delivered a laminated as-built circuit map inside the panel door.",
    hardwareStack: [
      "Schneider 36-Way Three-Phase Distribution Board",
      "Type-2 40kA AC Surge Protection Device",
      "Digital Phase Voltage & Current Relays",
      "25mm Armored Copper Sub-Main Feeders",
    ],
    commissioningChecks: [
      "All busbar connections torque-checked and marked",
      "Thermal camera baseline captured under full office load",
      "Printed and digital circuit schedules handed to facility ops",
    ],
  },
  {
    slug: "bodija-5kva-lithium-upgrade",
    title: "5 kVA Home Office Lithium & Solar Retrofit",
    role: "Systems Architect & Installer",
    location: "Bodija, Ibadan",
    category: "Inverters",
    year: "2025",
    image: "./images/project-5kva-compact.jpg",
    inverterSpec: "5 kVA Hybrid",
    storageSpec: "5.12 kWh LiFePO4",
    solarSpec: "6 × 550W (3.3 kWp)",
    outcomeMetric: "16+ hrs quiet night backup",
    summary:
      "Replaced a failing tubular lead-acid bank with a compact 48V LiFePO4 hybrid system for a remote engineering home office.",
    constraints:
      "Previous installer tied kitchen sockets onto the inverter bus and left charging voltage misconfigured, killing four tubular batteries in 14 months.",
    engineeringDecisions:
      "Separated kitchen and heavy outlets onto grid-only breakers, installed a dedicated 6-way inverter sub-board, configured closed-loop BMS charging on a 5.12 kWh wall battery, and added 6 rooftop panels for daily solar recharge.",
    measuredResult:
      "Full daytime solar autonomy for workstations, Starlink, fridge, and lighting, reaching 100% state-of-charge before 3:00 PM on clear days.",
    hardwareStack: [
      "5 kVA 48V Hybrid Inverter",
      "5.12 kWh 48V Wall-Mount LiFePO4 Battery",
      "6 × 550W Monocrystalline Panels",
      "Dedicated 6-Way Backup Sub-Distribution Box",
    ],
    commissioningChecks: [
      "Hidden masonry chasing for clean wall finish",
      "Low-voltage cut-off and float curves verified via BMS logs",
      "Handover walk-through on breaker isolation and load limits",
    ],
  },
];

export const CAREER_TIMELINE: CareerMilestone[] = [
  {
    period: "2021 — Present",
    role: "Founder & CEO",
    organization: "Aderoju Energy Systems LTD (Ibadan, Oyo State)",
    summary:
      "Evolved the practice into Aderoju Energy Systems LTD, leading hybrid, off-grid, and on-grid solar power systems, lithium storage, smart home lighting, and commercial electrical engineering across Ibadan, Lagos, Ogbomoso, and Abeokuta.",
    highlights: [
      "Commissioned residential and commercial solar and inverter plants across Southwest Nigeria",
      "Standardized switchboard retrofits, surge protection, and clean conduit finishes",
      "Built 24-hour emergency electrical fault diagnosis and aftercare support",
    ],
  },
  {
    period: "2018 — 2021",
    role: "Founder & Principal Electrical Engineer",
    organization: "Aderoju Electrical/Mechanical Contractor",
    summary:
      "Founded Aderoju Electrical/Mechanical Contractor, delivering code-compliant conduit and surface wiring, generator automatic changeover panels, tubular and lithium inverter backup, and mechanical-electrical installations.",
    highlights: [
      "Delivered full first-fix and second-fix wiring for new builds and renovations",
      "Transitioned residential and business clients from legacy generators to clean solar backup",
    ],
  },
];

export const CREDENTIALS = [
  "COREN & NEMSA Aligned Installation Standards",
  "IEC 60364 Low-Voltage Electrical Safety Practices",
  "Deye & Victron Hybrid Inverter Commissioning",
  "LiFePO4 Closed-Loop BMS & DC Protection Design",
  "Three-Phase Load Balancing & Thermal Inspection",
  "Field Mentoring for Junior Electrical Technicians",
];

export const HARDWARE_ECOSYSTEM = [
  "DEYE",
  "VICTRON ENERGY",
  "FELICITY SOLAR",
  "SCHNEIDER ELECTRIC",
  "ABB",
  "JINKO SOLAR",
  "CANADIAN SOLAR",
  "FLUKE DIAGNOSTICS",
];

export const SANDBOX_APPLIANCES: ApplianceItem[] = [
  { id: "led-lights", name: "LED Lights (15W)", watts: 15, category: "Base Load", defaultQty: 10 },
  { id: "fans", name: "Ceiling / Standing Fans", watts: 65, category: "Base Load", defaultQty: 4 },
  { id: "tv", name: "Smart TV & Media", watts: 140, category: "Base Load", defaultQty: 2 },
  { id: "fridge", name: "Inverter Fridge / Freezer", watts: 220, category: "Base Load", defaultQty: 1 },
  { id: "network", name: "Starlink / Router & Laptops", watts: 120, category: "Workstation", defaultQty: 2 },
  { id: "workstations", name: "Desktop Workstations", watts: 250, category: "Workstation", defaultQty: 0 },
  { id: "inverter-ac", name: "1.5 HP Inverter AC", watts: 1150, category: "Cooling & Motor", defaultQty: 1 },
  { id: "pump", name: "1 HP Water Pump", watts: 850, category: "Cooling & Motor", defaultQty: 0 },
];

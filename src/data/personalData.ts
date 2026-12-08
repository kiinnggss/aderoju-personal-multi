import {
  ATS_CHANGEOVER_IMG,
  HYBRID_SOLAR_IMG,
  INVERTER_BANK_IMG,
  SWITCHBOARD_IMG,
} from "./bundledAssets";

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
  location: "New Garage, Ibadan, Oyo State · Lagos, Ogbomoso & Abeokuta",
  bio: "Professionally trained electrical engineer and Founder of Aderoju Energy Systems LTD. Since 2018, I have led residential and commercial solar power builds, lithium and tubular inverter installations, switchboard upgrades, smart home lighting, and automatic changeover systems across Southwest Nigeria.",
  extendedBio:
    "My work began as Aderoju Electrical/Mechanical Contractor in 2018, delivering code-compliant electrical and mechanical installations with precision. Through steady field growth, the practice evolved into Aderoju Energy Systems LTD, expanding from conventional conduit and surface wiring into hybrid, off-grid, and on-grid solar power systems, lithium and tubular backup, solar water pumping, mini-grids, and smart energy automation.",
  email: "aomecontractors@gmail.com",
  phone: "+234 813 546 3210",
  whatsappNumber: "2348135463210",
  tiktokUrl: "https://www.tiktok.com/@aderojuenergy",
  tiktokHandle: "@aderojuenergy",
  companyName: "Aderoju Energy Systems LTD",
  companyUrl: "https://www.aderojuenergy.com/",
};

export const METRICS = [
  { value: "Since 2018", label: "Active in Electrical & Solar" },
  { value: "8+ Years", label: "Hands-On Field Engineering" },
  { value: "Ibadan · Lagos", label: "Oyo, Ogun & Southwest Coverage" },
  { value: "24/7", label: "Emergency Fault Response" },
];

export const DISCIPLINES: EngineeringDiscipline[] = [
  {
    id: "solar-power-systems",
    title: "Solar Power Systems (Hybrid, Off-Grid & On-Grid)",
    summary:
      "Custom hybrid, off-grid, and on-grid solar installations, plus solar water pumps, solar street lighting, and mini-grid developments.",
    focusPoints: [
      "Complete site design, permitting, sizing, and array commissioning",
      "Hybrid, off-grid, and net-metering on-grid system configurations",
      "Solar water pumping, street lighting, and preventative solar maintenance",
    ],
    standardsTag: "HYBRID · OFF-GRID · ON-GRID",
  },
  {
    id: "inverter-battery",
    title: "Inverter & Battery Installations (Lithium & Tubular)",
    summary:
      "Uninterrupted backup power systems sized to measured property loads using LiFePO4 lithium or tubular battery banks with fast recovery.",
    focusPoints: [
      "Custom load sizing for homes, offices, and commercial buildings",
      "Lithium and tubular battery banks commissioned for long cycle life",
      "Full warranty support, calibration, and post-install maintenance",
    ],
    standardsTag: "LITHIUM · TUBULAR BACKUP",
  },
  {
    id: "wiring-switchboards",
    title: "Residential & Commercial Wiring & Switchboards",
    summary:
      "Code-compliant conduit and surface wiring, distribution board retrofits, surge protection, and three-phase load balancing.",
    focusPoints: [
      "Neat conduit and surface wiring for new builds and renovations",
      "Switchboard upgrades, surge protection, and load redistribution",
      "Full circuit testing, commissioning, and handover documentation",
    ],
    standardsTag: "CONDUIT · SWITCHBOARD · SPD",
  },
  {
    id: "ats-smart-repairs",
    title: "ATS Changeover, Smart Lighting & 24/7 Diagnostics",
    summary:
      "Generator installations (5 kVA to 500 kVA) with automatic transfer switches, smart home lighting automation, and rapid fault diagnosis.",
    focusPoints: [
      "Zero-delay automatic changeover panels with phase-failure protection",
      "Remote-control lighting, motion sensors, timers, and energy monitoring",
      "24/7 emergency electrical fault-finding and preventative maintenance",
    ],
    standardsTag: "5–500 kVA ATS · SMART HOME",
  },
];

export const BUILDS: EngineeringBuild[] = [
  {
    slug: "residential-hybrid-solar-deployment",
    title: "Residential Hybrid Solar & Roof Array Deployment",
    role: "Lead Design & Commissioning",
    location: "Ibadan & Lagos, Nigeria",
    category: "Solar",
    year: "2026",
    image: HYBRID_SOLAR_IMG,
    inverterSpec: "Hybrid MPPT",
    storageSpec: "Lithium Storage",
    solarSpec: "Rooftop PV Array",
    outcomeMetric: "Clean 24/7 Power",
    summary:
      "Full rooftop solar array and hybrid inverter deployment engineered to cut daily generator dependence while maintaining seamless automatic backup.",
    constraints:
      "Unstable utility supply and high fuel spend required dependable daytime solar harvesting paired with safe AC/DC surge isolation.",
    engineeringDecisions:
      "Completed roof orientation and load audit, matched PV strings to hybrid MPPT windows, integrated lithium storage, and installed clean conduit runs.",
    measuredResult:
      "Immediate drop in generator runtime with reliable daytime solar generation and quiet overnight autonomy.",
    hardwareStack: [
      "Hybrid Solar Inverter Platform",
      "High-Efficiency Monocrystalline Panels",
      "Deep-Cycle Lithium Storage Bank",
      "AC/DC Surge Protection & Rotary Isolators",
    ],
    commissioningChecks: [
      "Roof rail structural mounting and string voltage verification",
      "Full load test and client handover documentation",
    ],
  },
  {
    slug: "lithium-tubular-backup-commissioning",
    title: "Home & Office Inverter & Battery Bank Commissioning",
    role: "Founder & Principal Engineer",
    location: "New Garage, Ibadan & Oyo State",
    category: "Inverters",
    year: "2026",
    image: INVERTER_BANK_IMG,
    inverterSpec: "Pure Sine Inverter",
    storageSpec: "Lithium / Tubular",
    solarSpec: "Solar-Ready Bus",
    outcomeMetric: "Uninterrupted Backup",
    summary:
      "Measured-load inverter and battery installation with separated backup circuits so essential appliances stay powered without stressing the battery bank.",
    constraints:
      "Oversized kitchen or heavy loads tied into backup circuits frequently cause early battery failure and inverter trips.",
    engineeringDecisions:
      "Profiled real appliance draw, isolated essential backup loads onto a dedicated sub-circuit, and calibrated inverter charging profiles for lithium or tubular banks.",
    measuredResult:
      "Fast recovery on grid return, clean wall layout, and stable backup runtime backed by warranty and aftercare.",
    hardwareStack: [
      "Pure Sine-Wave Inverter / Charger",
      "Lithium or Tubular Battery Bank",
      "Dedicated Backup Sub-Distribution Circuit",
      "DC Isolator & Battery Protection Gear",
    ],
    commissioningChecks: [
      "Charge and low-voltage cut-off thresholds verified on site",
      "Warranty handover and preventative maintenance plan",
    ],
  },
  {
    slug: "commercial-switchboard-retrofit",
    title: "Switchboard Retrofit, Surge Protection & Phase Balancing",
    role: "Lead Electrical Engineer",
    location: "Ibadan, Lagos & Abeokuta",
    category: "Electrical",
    year: "2025",
    image: SWITCHBOARD_IMG,
    inverterSpec: "DB Retrofit",
    storageSpec: "Class-II SPD",
    solarSpec: "Balanced Phases",
    outcomeMetric: "Code-Compliant Safety",
    summary:
      "Full distribution board modernization with surge protection, neat conduit dressing, and three-phase load rebalancing for growing buildings.",
    constraints:
      "Aging legacy switchboards with unbalanced phases and missing surge arrestors caused recurring breaker trips and limited expansion.",
    engineeringDecisions:
      "Rebuilt the distribution panel with properly rated breakers and surge protective devices, rebalanced single-phase loads, and labeled every outgoing circuit.",
    measuredResult:
      "Eliminated nuisance trips, improved voltage stability across phases, and delivered full circuit documentation.",
    hardwareStack: [
      "Modern Multi-Way Distribution Board",
      "Surge Protective Devices (SPD) & MCB/RCBOs",
      "Phase Monitoring & Load Balancing Gear",
      "Code-Compliant Conduit & Copper Cabling",
    ],
    commissioningChecks: [
      "Circuit continuity, insulation, and earth loop testing",
      "Permanent circuit directory mounted inside panel",
    ],
  },
  {
    slug: "standby-generator-ats-integration",
    title: "Standby Generator & Automatic Transfer Switch (ATS) Build",
    role: "Founder & Principal Engineer",
    location: "Ibadan, Lagos & Ogbomoso",
    category: "Commercial",
    year: "2025",
    image: ATS_CHANGEOVER_IMG,
    inverterSpec: "5–500 kVA ATS",
    storageSpec: "Phase Protection",
    solarSpec: "Hybrid Integration",
    outcomeMetric: "Zero-Delay Transfer",
    summary:
      "Automated standby generator and changeover panel built with contactors, motorized breakers, and phase-failure protection for zero manual switching.",
    constraints:
      "Commercial sites needed automatic transition between utility mains, solar/inverter backup, and standby generators without interrupting operations.",
    engineeringDecisions:
      "Engineered a custom ATS panel with adjustable start/cool-down timers, phase-failure protection, and clean hybrid inverter integration.",
    measuredResult:
      "Seamless automatic transfer on outage, tested under full load and delivered with a Certificate of Compliance.",
    hardwareStack: [
      "5 kVA – 500 kVA Standby Generator Integration",
      "Automatic Transfer Switch (ATS) Panel",
      "Phase-Failure Relay & Adjustable Timers",
      "Hybrid Inverter & Smart Lighting Controls",
    ],
    commissioningChecks: [
      "Full-load mains-to-generator and solar transfer test",
      "Certificate of Compliance issued at handover",
    ],
  },
];

export const CAREER_TIMELINE: CareerMilestone[] = [
  {
    period: "2021 — Present",
    role: "Founder & CEO",
    organization: "Aderoju Energy Systems LTD (New Garage, Ibadan, Oyo State)",
    summary:
      "Expanded the practice into Aderoju Energy Systems LTD, delivering hybrid, off-grid, and on-grid solar power systems, lithium and tubular inverters, switchboard retrofits, smart home lighting, CCTV, solar water pumps, and 5–500 kVA ATS installations across Ibadan, Lagos, Ogbomoso, and Abeokuta.",
    highlights: [
      "Mission: deliver top-quality, affordable, lasting energy solutions that meet modern standards",
      "Vision: be a leading, trusted name in renewable and electrical energy solutions across Africa",
      "Provides 24-hour emergency fault diagnosis, transparent quotes, and post-install aftercare",
    ],
  },
  {
    period: "2018 — 2021",
    role: "Founder & Principal Electrical Engineer",
    organization: "Aderoju Electrical/Mechanical Contractor",
    summary:
      "Founded Aderoju Electrical/Mechanical Contractor, building a reputation for precision residential and commercial conduit wiring, switchboard design, mechanical-electrical installations, and backup power engineering.",
    highlights: [
      "Delivered code-compliant conduit and surface wiring for new builds and renovations",
      "Laid the engineering foundation that evolved into Aderoju Energy Systems LTD",
    ],
  },
];

export const CREDENTIALS = [
  "Professionally Trained Electrical Engineer (Active Since 2018)",
  "Licensed Electricians & Certified Solar Installation Standards",
  "Hybrid, Off-Grid & On-Grid Solar Commissioning",
  "Switchboard Retrofits, Surge Protection & Load Balancing",
  "5 kVA – 500 kVA Generator & Automatic Changeover (ATS) Compliance",
  "24/7 Electrical Fault Diagnosis, Smart Lighting & Preventative Maintenance",
];

export const HARDWARE_ECOSYSTEM = [
  "HYBRID SOLAR",
  "OFF-GRID & ON-GRID PV",
  "LiFePO4 LITHIUM",
  "TUBULAR BACKUP",
  "ATS PANELS",
  "SURGE PROTECTION",
  "SMART LIGHTING",
  "SOLAR WATER PUMPS",
];

export const SANDBOX_APPLIANCES: ApplianceItem[] = [
  { id: "led-lights", name: "LED Lights (15W)", watts: 15, category: "Base Load", defaultQty: 10 },
  { id: "fans", name: "Ceiling / Standing Fans", watts: 65, category: "Base Load", defaultQty: 4 },
  { id: "tv", name: "Smart TV & Media", watts: 140, category: "Base Load", defaultQty: 2 },
  { id: "fridge", name: "Inverter Fridge / Freezer", watts: 220, category: "Base Load", defaultQty: 1 },
  { id: "network", name: "Starlink / Router & Laptops", watts: 120, category: "Workstation", defaultQty: 2 },
  { id: "workstations", name: "Desktop Workstations", watts: 250, category: "Workstation", defaultQty: 0 },
  { id: "inverter-ac", name: "1.5 HP Inverter AC", watts: 1150, category: "Cooling & Motor", defaultQty: 1 },
  { id: "pump", name: "1 HP Solar / Borehole Pump", watts: 850, category: "Cooling & Motor", defaultQty: 0 },
];

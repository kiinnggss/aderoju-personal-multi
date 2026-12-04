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
  linkedinUrl: "https://www.aderojuenergy.com/about",
  companyName: "Aderoju Energy Systems LTD",
  companyUrl: "https://www.aderojuenergy.com/",
};

export const METRICS = [
  { value: "Since 2018", label: "Operating in Electrical & Solar" },
  { value: "8+ Years", label: "Hands-On Field Engineering" },
  { value: "7 Core Areas", label: "Solar, Inverters, Wiring & ATS" },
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
    slug: "hybrid-offgrid-solar-systems",
    title: "Hybrid, Off-Grid & On-Grid Solar Power Systems",
    role: "Lead Solar & Electrical Engineer",
    location: "Ibadan & Lagos, Nigeria",
    category: "Solar",
    year: "2026",
    image: "./images/real-hybrid-solar.jpg",
    inverterSpec: "Hybrid / Off-Grid",
    storageSpec: "Lithium & Tubular",
    solarSpec: "Monocrystalline PV",
    outcomeMetric: "Clean 24/7 Power",
    summary:
      "Turnkey hybrid, off-grid, and on-grid solar power systems designed to slash fuel bills and keep homes and businesses running continuously.",
    constraints:
      "High grid instability and rising diesel costs required dependable solar generation paired with safe surge protection and clean rooftop mounting.",
    engineeringDecisions:
      "Engineered end-to-end site sizing, matched PV strings to hybrid MPPT inverters, integrated lithium storage, and commissioned full AC/DC protection with aftercare support.",
    measuredResult:
      "Immediate drop in generator dependence with consistent daytime solar power, automatic backup recovery, and full handover documentation.",
    hardwareStack: [
      "Hybrid / Off-Grid Solar Inverter Platform",
      "High-Efficiency Monocrystalline Solar Panels",
      "Lithium / Tubular Deep-Cycle Storage Bank",
      "AC/DC Surge Protection & Rotary Isolators",
    ],
    commissioningChecks: [
      "Site design, roof rail mounting, and string voltage verification",
      "Full load testing and client handover documentation",
    ],
  },
  {
    slug: "lithium-tubular-inverter-backup",
    title: "Lithium & Tubular Inverter Backup Installations",
    role: "Founder & Principal Engineer",
    location: "New Garage, Ibadan & Oyo State",
    category: "Inverters",
    year: "2026",
    image: "./images/real-inverter-bank.jpg",
    inverterSpec: "Pure Sine Inverter",
    storageSpec: "Lithium / Tubular",
    solarSpec: "Solar-Ready Bus",
    outcomeMetric: "Uninterrupted Backup",
    summary:
      "Professionally sized inverter and battery backup systems engineered for fast recovery, clean circuit separation, and long battery life.",
    constraints:
      "Clients needed quiet, reliable backup power without premature battery degradation caused by overloaded circuits or poor charging setups.",
    engineeringDecisions:
      "Measured real appliance loads before sizing, separated heavy loads from backup circuits, calibrated charge profiles for lithium or tubular banks, and mounted tidy wall enclosures.",
    measuredResult:
      "Smooth uninterrupted backup across essential lighting, refrigeration, and office equipment backed by installation warranty and maintenance.",
    hardwareStack: [
      "Pure Sine-Wave Inverter / Charger",
      "LiFePO4 Lithium or Tubular Battery Bank",
      "Dedicated Backup Sub-Distribution Circuit",
      "Battery Protection & DC Isolator Gear",
    ],
    commissioningChecks: [
      "Charge/discharge voltage calibration verified on site",
      "Warranty registration and preventative maintenance schedule",
    ],
  },
  {
    slug: "switchboard-upgrades-distribution",
    title: "Switchboard Upgrades, Wiring & Load Balancing",
    role: "Lead Electrical Engineer",
    location: "Ibadan, Lagos & Abeokuta",
    category: "Electrical",
    year: "2025",
    image: "./images/real-switchboard.jpg",
    inverterSpec: "DB Retrofit",
    storageSpec: "Surge Protection",
    solarSpec: "Balanced Phases",
    outcomeMetric: "Code-Compliant Safety",
    summary:
      "Distribution board retrofits, conduit and surface wiring, surge protection, and phase load rebalancing for residential and commercial buildings.",
    constraints:
      "Aging panels, unbalanced loads, and missing surge protection caused frequent breaker trips and left electrical systems unsafe for expansion.",
    engineeringDecisions:
      "Upgraded distribution boards with modern circuit breakers and surge protective devices, rebalanced phase loads, and delivered clean conduit and surface wiring.",
    measuredResult:
      "Eliminated nuisance outages, increased safe expansion capacity, and handed over fully tested, clearly documented circuits.",
    hardwareStack: [
      "Modern Multi-Way Distribution Board",
      "Surge Protective Devices (SPD) & MCB/RCBOs",
      "Load Balancing & Phase Monitoring Gear",
      "Code-Compliant Conduit & Copper Cabling",
    ],
    commissioningChecks: [
      "Full circuit continuity, insulation, and earth testing",
      "Clear circuit labeling and compliance handover docs",
    ],
  },
  {
    slug: "generator-ats-smart-automation",
    title: "Generator Installation, Automatic Changeover & Smart Controls",
    role: "Founder & Principal Engineer",
    location: "Ibadan, Lagos & Ogbomoso",
    category: "Commercial",
    year: "2025",
    image: "./images/real-ats-changeover.jpg",
    inverterSpec: "5–500 kVA ATS",
    storageSpec: "Phase Protection",
    solarSpec: "Hybrid Integration",
    outcomeMetric: "Zero-Delay Transfer",
    summary:
      "Standby generator integration (5 kVA to 500 kVA) with motorized automatic transfer switches, phase-failure protection, and smart lighting controls.",
    constraints:
      "Commercial and residential sites needed seamless automatic switching between utility grid, solar/inverter, and standby generators without manual intervention.",
    engineeringDecisions:
      "Built contactor and motorized-breaker automatic changeover panels with adjustable timers and phase-failure protection, paired with hybrid inverter integration and smart remote-control lighting.",
    measuredResult:
      "Seamless switchover the moment grid power fails, tested under full load and handed over with a Certificate of Compliance.",
    hardwareStack: [
      "5 kVA – 500 kVA Standby Generator Setup",
      "Automatic Transfer Switch (ATS) Panel",
      "Phase-Failure Relay & Adjustable Timers",
      "Smart Remote-Control Lighting & Energy Monitoring",
    ],
    commissioningChecks: [
      "Full-load automatic transfer test between mains, solar, and generator",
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

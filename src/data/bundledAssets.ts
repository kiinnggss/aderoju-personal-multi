import portraitImg from "../assets/aderoju-portrait.webp";
import heroSolarImg from "../assets/real-hero-solar.webp";
import hybridSolarImg from "../assets/real-hybrid-solar.webp";
import inverterBankImg from "../assets/real-inverter-bank.webp";
import switchboardImg from "../assets/real-switchboard.webp";
import atsChangeoverImg from "../assets/real-ats-changeover.webp";
import smartLightingImg from "../assets/real-smart-lighting.webp";

export const PORTRAIT_IMG = portraitImg;
export const HERO_SOLAR_IMG = heroSolarImg;
export const HYBRID_SOLAR_IMG = hybridSolarImg;
export const INVERTER_BANK_IMG = inverterBankImg;
export const SWITCHBOARD_IMG = switchboardImg;
export const ATS_CHANGEOVER_IMG = atsChangeoverImg;
export const SMART_LIGHTING_IMG = smartLightingImg;

export interface FieldGalleryItem {
  id: string;
  code: string;
  title: string;
  location: string;
  spec: string;
  image: string;
}

export const FIELD_GALLERY: FieldGalleryItem[] = [
  {
    id: "hybrid-roof",
    code: "FLD-01",
    title: "Hybrid Rooftop PV Array",
    location: "Ibadan & Lagos",
    spec: "MPPT · LiFePO4 Bus",
    image: hybridSolarImg,
  },
  {
    id: "inverter-wall",
    code: "FLD-02",
    title: "Inverter & Lithium Bank",
    location: "New Garage, Ibadan",
    spec: "Pure Sine · Dedicated Sub-DB",
    image: inverterBankImg,
  },
  {
    id: "switchboard",
    code: "FLD-03",
    title: "Three-Phase DB & SPD Retrofit",
    location: "Ibadan · Abeokuta",
    spec: "Class-II SPD · Balanced Phases",
    image: switchboardImg,
  },
  {
    id: "ats-panel",
    code: "FLD-04",
    title: "5–500 kVA ATS Changeover",
    location: "Oyo & Ogun State",
    spec: "Zero-Delay Auto Transfer",
    image: atsChangeoverImg,
  },
  {
    id: "smart-lighting",
    code: "FLD-05",
    title: "Smart Lighting & Field Rig",
    location: "Southwest Nigeria",
    spec: "Automation · Surge Isolation",
    image: smartLightingImg,
  },
];

const LEGACY_ASSET_MAP: Record<string, string> = {
  "./images/aderoju-portrait.png": portraitImg,
  "/images/aderoju-portrait.png": portraitImg,
  "./images/real-hero-solar.jpg": heroSolarImg,
  "/images/real-hero-solar.jpg": heroSolarImg,
  "./images/real-hybrid-solar.jpg": hybridSolarImg,
  "/images/real-hybrid-solar.jpg": hybridSolarImg,
  "./images/real-inverter-bank.jpg": inverterBankImg,
  "/images/real-inverter-bank.jpg": inverterBankImg,
  "./images/real-switchboard.jpg": switchboardImg,
  "/images/real-switchboard.jpg": switchboardImg,
  "./images/real-ats-changeover.jpg": atsChangeoverImg,
  "/images/real-ats-changeover.jpg": atsChangeoverImg,
  "./images/real-smart-lighting.jpg": smartLightingImg,
  "/images/real-smart-lighting.jpg": smartLightingImg,
  "./images/hero-inverter-wall.jpg": inverterBankImg,
};

export function resolvePortfolioImage(url: string | undefined, fallback: string): string {
  if (!url) return fallback;
  const trimmed = url.trim();
  if (trimmed.startsWith("data:")) return trimmed;
  return LEGACY_ASSET_MAP[trimmed] ?? trimmed;
}

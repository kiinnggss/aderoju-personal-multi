import { useEffect, useState } from "react";
import {
  BUILDS,
  CAREER_TIMELINE,
  CREDENTIALS,
  METRICS,
  PROFILE,
  type BuildCategory,
  type CareerMilestone,
  type EngineeringBuild,
} from "./personalData";
import {
  INVERTER_BANK_IMG,
  PORTRAIT_IMG,
  resolvePortfolioImage,
} from "./bundledAssets";

const STORAGE_KEY = "aderoju_cms_demo_v4";

interface CmsBuildRaw {
  id: string;
  title: string;
  role: string;
  location: string;
  category: BuildCategory;
  year: string;
  status: "published" | "draft";
  image: string;
  inverterSpec: string;
  storageSpec: string;
  solarSpec: string;
  outcomeMetric: string;
  summary: string;
  constraints: string;
  engineeringDecisions: string;
}

interface CmsStateRaw {
  profile?: {
    fullName?: string;
    title?: string;
    location?: string;
    bio?: string;
    portraitUrl?: string;
    email?: string;
    phone?: string;
    companyName?: string;
    companyUrl?: string;
    kwCommissioned?: string;
    systemsBuilt?: string;
    yearsExperience?: string;
    earthTarget?: string;
  };
  builds?: CmsBuildRaw[];
  milestones?: Array<{
    id: string;
    period: string;
    role: string;
    organization: string;
    summary: string;
  }>;
  credentials?: string[];
}

export interface LivePortfolioData {
  profile: typeof PROFILE;
  portraitUrl: string;
  metrics: typeof METRICS;
  builds: EngineeringBuild[];
  milestones: CareerMilestone[];
  credentials: string[];
  isSyncedFromCms: boolean;
}

const DEFAULT_PORTRAIT = PORTRAIT_IMG;

function readLiveData(): LivePortfolioData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        profile: PROFILE,
        portraitUrl: DEFAULT_PORTRAIT,
        metrics: METRICS,
        builds: BUILDS,
        milestones: CAREER_TIMELINE,
        credentials: CREDENTIALS,
        isSyncedFromCms: false,
      };
    }
    const parsed = JSON.parse(raw) as CmsStateRaw;
    const p = parsed.profile ?? {};

    const profile = {
      ...PROFILE,
      fullName: p.fullName || PROFILE.fullName,
      name: (p.fullName || PROFILE.fullName).replace(/^Engr\.\s*/i, "") || PROFILE.name,
      title: p.title || PROFILE.title,
      location: p.location || PROFILE.location,
      bio: p.bio || PROFILE.bio,
      email: p.email || PROFILE.email,
      phone: p.phone || PROFILE.phone,
      companyName: p.companyName || PROFILE.companyName,
      companyUrl: p.companyUrl || PROFILE.companyUrl,
    };

    const metrics = [
      { value: p.kwCommissioned || METRICS[0].value, label: METRICS[0].label },
      { value: p.systemsBuilt || METRICS[1].value, label: METRICS[1].label },
      { value: p.yearsExperience || METRICS[2].value, label: METRICS[2].label },
      { value: p.earthTarget || METRICS[3].value, label: METRICS[3].label },
    ];

    const builds: EngineeringBuild[] = Array.isArray(parsed.builds)
      ? parsed.builds
          .filter((b) => b.status === "published")
          .map((b) => ({
            slug: b.id,
            title: b.title || "Untitled Build",
            role: b.role || "Lead Systems Engineer",
            location: b.location || profile.location,
            category: b.category || "Solar",
            year: b.year || "2026",
            image: resolvePortfolioImage(b.image, INVERTER_BANK_IMG),
            inverterSpec: b.inverterSpec || "Hybrid Inverter",
            storageSpec: b.storageSpec || "LiFePO4 Storage",
            solarSpec: b.solarSpec || "Solar Array",
            outcomeMetric: b.outcomeMetric || "24/7 Power",
            summary: b.summary || "Commissioned solar and electrical system.",
            constraints:
              b.constraints ||
              "Site load profile and voltage stability verified during audit.",
            engineeringDecisions:
              b.engineeringDecisions ||
              "Sized inverter, battery bank, and protection gear to measured load.",
            measuredResult:
              b.outcomeMetric
                ? `Verified in field testing: ${b.outcomeMetric}.`
                : "Verified under full load commissioning.",
            hardwareStack: [
              b.inverterSpec || "Hybrid Inverter",
              b.storageSpec || "LiFePO4 Battery Bank",
              b.solarSpec || "Monocrystalline Solar Array",
              "Class-II AC/DC Surge & Earthing Protection",
            ],
            commissioningChecks: [
              "Earth loop impedance and breaker selectivity verified",
              "Clean trunking and engraved circuit directory installed",
            ],
          }))
      : BUILDS;

    const milestones: CareerMilestone[] = Array.isArray(parsed.milestones)
      ? parsed.milestones.map((m) => ({
          period: m.period,
          role: m.role,
          organization: m.organization,
          summary: m.summary,
          highlights: [],
        }))
      : CAREER_TIMELINE;

    const credentials = Array.isArray(parsed.credentials)
      ? parsed.credentials
      : CREDENTIALS;

    return {
      profile,
      portraitUrl: resolvePortfolioImage(p.portraitUrl, DEFAULT_PORTRAIT),
      metrics,
      builds: builds.length > 0 ? builds : BUILDS,
      milestones,
      credentials,
      isSyncedFromCms: true,
    };
  } catch {
    return {
      profile: PROFILE,
      portraitUrl: DEFAULT_PORTRAIT,
      metrics: METRICS,
      builds: BUILDS,
      milestones: CAREER_TIMELINE,
      credentials: CREDENTIALS,
      isSyncedFromCms: false,
    };
  }
}

export function useLivePortfolio(): LivePortfolioData {
  const [data, setData] = useState<LivePortfolioData>(() => readLiveData());

  useEffect(() => {
    const sync = () => setData(readLiveData());
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === STORAGE_KEY) sync();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", sync);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", sync);
    };
  }, []);

  return data;
}

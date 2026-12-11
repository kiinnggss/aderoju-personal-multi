import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BatteryCharging,
  Building2,
  CheckCircle2,
  Cpu,
  Mail,
  MapPin,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  Sun,
  Wrench,
  Zap,
} from "lucide-react";
import {
  DISCIPLINES,
  HARDWARE_ECOSYSTEM,
  type BuildCategory,
  type EngineeringBuild,
} from "../data/personalData";
import { HERO_SOLAR_IMG } from "../data/bundledAssets";
import { useLivePortfolio } from "../data/useLivePortfolio";
import { CircuitBlock } from "../components/CircuitBlock";
import { SizingSandbox } from "../components/SizingSandbox";
import { FieldPhotoAccordion, SpotlightCard } from "../components/StudioMotion";

export interface CircuitControl {
  isEnergized: (id: string) => boolean;
  isActive: (id: string) => boolean;
}

export type PersonalPageRoute =
  | "home"
  | "builds"
  | "experience"
  | "sandbox"
  | "contact";

interface MultiPagePersonalProps {
  page: PersonalPageRoute;
  buildSlug: string | null;
  onNavigate: (page: PersonalPageRoute, slug?: string | null) => void;
  circuits: CircuitControl;
}

const DISCIPLINE_ICONS = [Sun, BatteryCharging, Zap, Wrench];
const CATEGORIES: Array<"All" | BuildCategory> = [
  "All",
  "Solar",
  "Inverters",
  "Electrical",
  "Commercial",
];

export function MultiPagePersonal({
  page,
  buildSlug,
  onNavigate,
  circuits,
}: MultiPagePersonalProps) {
  const {
    profile: PROFILE,
    portraitUrl,
    metrics: METRICS,
    builds: BUILDS,
    milestones: CAREER_TIMELINE,
    credentials: CREDENTIALS,
  } = useLivePortfolio();
  const [activeCategory, setActiveCategory] = useState<"All" | BuildCategory>("All");

  // Full Engineering Build Log Detail Page
  if (page === "builds" && buildSlug) {
    const build = BUILDS.find((b) => b.slug === buildSlug) ?? BUILDS[0];
    const others = BUILDS.filter((b) => b.slug !== build.slug).slice(0, 2);

    return (
      <div>
        <CircuitBlock
          circuitId="mp-build-hero"
          circuitCode="CKT-01 · BUILD LOG"
          energized={circuits.isEnergized("mp-build-hero")}
          active={circuits.isActive("mp-build-hero")}
        >
          <section className="bg-[#090D12] spec-grid-bg py-12 sm:py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <button
                type="button"
                onClick={() => onNavigate("builds", null)}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-400 hover:text-amber-300 mb-6 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Selected Builds
              </button>

              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-slate-400 mb-3">
                <span className="rounded bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-amber-300">
                  {build.category}
                </span>
                <span>·</span>
                <span className="text-slate-200">{build.role}</span>
                <span>·</span>
                <span>{build.location}</span>
                <span>·</span>
                <span>{build.year}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-white max-w-3xl mb-8">
                {build.title}
              </h1>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Inverter / Main", value: build.inverterSpec },
                  { label: "Storage / Gear", value: build.storageSpec },
                  { label: "Solar / Scope", value: build.solarSpec },
                  { label: "Measured Outcome", value: build.outcomeMetric },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-slate-800 bg-[#0E141B] p-4"
                  >
                    <p className="font-mono text-[10px] uppercase text-slate-500">{s.label}</p>
                    <p className="font-mono text-sm font-semibold text-white mt-1">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </CircuitBlock>

        <CircuitBlock
          circuitId="mp-build-body"
          circuitCode="CKT-02 · FIELD NOTES"
          energized={circuits.isEnergized("mp-build-body")}
          active={circuits.isActive("mp-build-body")}
        >
          <section className="py-14 bg-[#0C1118] border-t border-slate-800">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="rounded-2xl overflow-hidden border border-white/15 mb-12 bg-slate-950">
                <img
                  src={build.image}
                  alt={build.title}
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  className="w-full max-h-[500px] object-cover"
                />
              </div>

              <div className="grid lg:grid-cols-12 gap-10">
                <div className="lg:col-span-7 space-y-8">
                  <div>
                    <h2 className="font-mono text-xs uppercase tracking-wider text-amber-400 mb-2">
                      01 · Site Constraints
                    </h2>
                    <p className="text-slate-300 leading-relaxed">{build.constraints}</p>
                  </div>
                  <div>
                    <h2 className="font-mono text-xs uppercase tracking-wider text-amber-400 mb-2">
                      02 · Engineering Decisions
                    </h2>
                    <p className="text-slate-300 leading-relaxed">
                      {build.engineeringDecisions}
                    </p>
                  </div>
                  <div>
                    <h2 className="font-mono text-xs uppercase tracking-wider text-amber-400 mb-2">
                      03 · Measured Result
                    </h2>
                    <p className="text-slate-300 leading-relaxed">{build.measuredResult}</p>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div className="rounded-2xl border border-slate-800 bg-[#090D12] p-6">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-4">
                      Hardware Stack
                    </h3>
                    <ul className="space-y-3 text-sm text-slate-300">
                      {build.hardwareStack.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-slate-800 bg-[#090D12] p-6">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-4">
                      Commissioning Sign-Off
                    </h3>
                    <ul className="space-y-3 text-sm text-slate-300">
                      {build.commissioningChecks.map((check) => (
                        <li key={check} className="flex items-start gap-2.5">
                          <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{check}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-16 pt-10 border-t border-slate-800">
                <h3 className="text-lg font-bold text-white mb-5">More engineering builds</h3>
                <div className="grid md:grid-cols-2 gap-5">
                  {others.map((o) => (
                    <button
                      key={o.slug}
                      type="button"
                      onClick={() => onNavigate("builds", o.slug)}
                      className="text-left rounded-xl border border-slate-800 bg-[#090D12] p-5 hover:border-amber-500/50 transition cursor-pointer flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-mono text-xs text-amber-400">{o.category}</p>
                        <p className="font-bold text-white mt-1">{o.title}</p>
                        <p className="font-mono text-xs text-slate-400 mt-1">
                          {o.inverterSpec} · {o.storageSpec}
                        </p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-slate-500 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </CircuitBlock>
      </div>
    );
  }

  // HOME Page
  if (page === "home") {
    return (
      <div>
        <CircuitBlock
          circuitId="mp-home-hero"
          circuitCode="CKT-01 · PROFILE"
          voltageLabel="48V DC / 230V AC"
          energized={circuits.isEnergized("mp-home-hero")}
          active={circuits.isActive("mp-home-hero")}
        >
          <section className="relative overflow-hidden bg-[#06090D] spec-grid-bg">
            <div aria-hidden="true" className="hero-shafts pointer-events-none absolute inset-0" />
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -right-10 top-6 font-display text-[120px] sm:text-[190px] font-extrabold uppercase leading-none tracking-tight text-white/[0.025]"
            >
              230V · 50Hz
            </div>
            <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20">
              <div className="grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-3.5 py-1 text-[11px] font-mono uppercase tracking-wider text-amber-300 mb-6 backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    {PROFILE.subtitle}
                  </div>
                  <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold uppercase text-white leading-[0.98] mb-4">
                    {PROFILE.fullName}
                  </h1>
                  <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-amber-400 mb-5">
                    {PROFILE.title} · Field-Commissioned Since 2018
                  </p>
                  <p className="text-sm sm:text-base lg:text-[17px] text-slate-300 leading-relaxed max-w-[64ch] mb-8">
                    {PROFILE.bio}
                  </p>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate("builds")}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_10px_28px_rgba(245,158,11,0.24)] hover:bg-amber-400 transition cursor-pointer"
                    >
                      Inspect Engineering Builds
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <a
                      href={PROFILE.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-100 hover:border-amber-400/60 transition"
                    >
                      Visit {PROFILE.companyName}
                      <ArrowUpRight className="h-4 w-4 text-amber-400" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative mx-auto max-w-[320px] sm:max-w-md lg:max-w-none rounded-2xl overflow-hidden border border-white/15 bg-[#0C1219] shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
                    <img
                      src={portraitUrl}
                      alt={PROFILE.fullName}
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      className="w-full aspect-[4/5] object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06090D]/90 via-[#06090D]/30 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/15 bg-[#06090D]/88 backdrop-blur-md p-3 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase text-amber-400 truncate">
                          Founder &amp; CEO
                        </p>
                        <p className="text-xs font-semibold text-white truncate">
                          {PROFILE.companyName}
                        </p>
                      </div>
                      <span className="rounded bg-emerald-500/15 border border-emerald-400/35 px-2 py-0.5 font-mono text-[10px] text-emerald-300 shrink-0">
                        EST. 2018
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {METRICS.map((m, idx) => (
                  <SpotlightCard
                    key={m.label}
                    className="rounded-xl border border-white/10 bg-white/[0.025] p-4 sm:p-5"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-widest text-amber-400/80 mb-1">
                      0{idx + 1}
                    </p>
                    <p className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-white leading-none">
                      {m.value}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1.5">{m.label}</p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </section>
        </CircuitBlock>

        <CircuitBlock
          circuitId="mp-home-disciplines"
          circuitCode="CKT-02 · DISCIPLINES"
          energized={circuits.isEnergized("mp-home-disciplines")}
          active={circuits.isActive("mp-home-disciplines")}
        >
          <section className="py-16 bg-[#0C1118] border-t border-slate-800">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                    Engineering Focus
                  </p>
                  <h2 className="text-3xl font-bold text-white">Core technical disciplines</h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("experience")}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 cursor-pointer"
                >
                  Experience &amp; credentials
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {DISCIPLINES.map((d, idx) => {
                  const Icon = DISCIPLINE_ICONS[idx % DISCIPLINE_ICONS.length];
                  return (
                    <SpotlightCard
                      key={d.id}
                      className="rounded-xl border border-white/10 bg-[#06090D] p-5 hover:border-amber-400/35 transition"
                    >
                      <div className="h-9 w-9 rounded-lg bg-amber-500/10 border border-amber-400/30 text-amber-400 flex items-center justify-center mb-4">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="text-lg font-bold uppercase text-white mb-2">{d.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {d.summary}
                      </p>
                    </SpotlightCard>
                  );
                })}
              </div>
            </div>
          </section>
        </CircuitBlock>

        <CircuitBlock
          circuitId="mp-home-builds"
          circuitCode="CKT-03 · SELECTED WORK"
          energized={circuits.isEnergized("mp-home-builds")}
          active={circuits.isActive("mp-home-builds")}
        >
          <section className="py-16 bg-[#F4F5F7] text-slate-950 border-y border-slate-200">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-700 mb-2">
                    Selected Builds
                  </p>
                  <h2 className="text-3xl font-bold text-slate-950">Recent field logs</h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("builds")}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 hover:text-amber-700 cursor-pointer"
                >
                  View all builds
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {BUILDS.slice(0, 3).map((b) => (
                  <article
                    key={b.slug}
                    onClick={() => onNavigate("builds", b.slug)}
                    className="group cursor-pointer rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-slate-400 hover:shadow-md transition"
                  >
                    <div className="aspect-[4/4] sm:aspect-[4/3] bg-slate-900 overflow-hidden">
                      <img
                        src={b.image}
                        alt={b.title}
                        loading="eager"
                        decoding="sync"
                        fetchPriority="high"
                        className="h-full w-full object-cover group-hover:scale-[1.03] transition duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <p className="font-mono text-[11px] font-semibold text-amber-700 mb-1">
                        {b.inverterSpec} · {b.storageSpec}
                      </p>
                      <h3 className="font-bold text-slate-950 group-hover:text-amber-700 transition mb-1.5">
                        {b.title}
                      </h3>
                      <p className="text-xs text-slate-500">{b.role}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </CircuitBlock>

        <CircuitBlock
          circuitId="mp-home-sandbox"
          circuitCode="CKT-04 · SANDBOX"
          energized={circuits.isEnergized("mp-home-sandbox")}
          active={circuits.isActive("mp-home-sandbox")}
        >
          <section className="py-14 bg-[#0C1118] border-t border-slate-800">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                  Engineering Sizing Sandbox
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                  Test how I calculate inverter, lithium, and solar array ratings.
                </h2>
                <p className="text-sm text-slate-400">
                  Interactive reference tool covering diversity factor, autonomy hours, and 48V DC
                  bus cable sizing.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("sandbox")}
                className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition cursor-pointer"
              >
                Open Sizing Sandbox
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        </CircuitBlock>
      </div>
    );
  }

  // BUILDS Index Page
  if (page === "builds") {
    const filtered =
      activeCategory === "All"
        ? BUILDS
        : BUILDS.filter((b) => b.category === activeCategory);

    return (
      <div>
        <CircuitBlock
          circuitId="mp-builds-hero"
          circuitCode="CKT-01 · ARCHIVE"
          energized={circuits.isEnergized("mp-builds-hero")}
          active={circuits.isActive("mp-builds-hero")}
        >
          <section className="relative overflow-hidden bg-[#06090D] spec-grid-bg py-14">
            <div aria-hidden="true" className="hero-shafts pointer-events-none absolute inset-0" />
            <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                Selected Builds &amp; Field Archive
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold uppercase text-white max-w-3xl mb-4">
                Engineering project logs.
              </h1>
              <p className="text-slate-400 max-w-2xl mb-10">
                Inspect real field installations below, or open any build log for site constraints,
                architecture choices, hardware stack, and commissioning sign-off checks.
              </p>
              <FieldPhotoAccordion />
            </div>
          </section>
        </CircuitBlock>

        <CircuitBlock
          circuitId="mp-builds-grid"
          circuitCode="CKT-02 · FIELD LOGS"
          energized={circuits.isEnergized("mp-builds-grid")}
          active={circuits.isActive("mp-builds-grid")}
        >
          <section className="py-14 bg-[#F4F5F7] text-slate-950 border-t border-slate-200">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap gap-2 mb-8">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-lg px-3.5 py-2 font-mono text-xs transition cursor-pointer ${
                      activeCategory === cat
                        ? "bg-slate-950 text-white font-semibold"
                        : "border border-slate-300 bg-white text-slate-700 hover:border-slate-500"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-7">
                {filtered.map((build: EngineeringBuild) => (
                  <article
                    key={build.slug}
                    onClick={() => onNavigate("builds", build.slug)}
                    className="group cursor-pointer rounded-2xl border border-slate-200 bg-white overflow-hidden hover:border-slate-400 hover:shadow-lg transition"
                  >
                    <div className="aspect-[4/4] sm:aspect-[4/3] bg-slate-900 overflow-hidden relative">
                      <img
                        src={build.image}
                        alt={build.title}
                        loading="eager"
                        decoding="sync"
                        fetchPriority="high"
                        className="h-full w-full object-cover group-hover:scale-[1.03] transition duration-500"
                      />
                      <span className="absolute top-3 left-3 rounded bg-slate-950/90 px-2.5 py-1 font-mono text-[10px] uppercase text-amber-400">
                        {build.category} · {build.year}
                      </span>
                    </div>
                    <div className="p-6">
                      <p className="font-mono text-xs font-semibold text-amber-700 mb-1.5">
                        {build.role}
                      </p>
                      <h2 className="text-xl font-bold text-slate-950 group-hover:text-amber-700 transition mb-2">
                        {build.title}
                      </h2>
                      <p className="text-sm text-slate-600 mb-5">{build.summary}</p>
                      <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 font-mono text-xs mb-4">
                        <div>
                          <span className="block text-[10px] uppercase text-slate-600">
                            Inverter
                          </span>
                          <span className="font-semibold text-slate-900">{build.inverterSpec}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase text-slate-600">
                            Storage
                          </span>
                          <span className="font-semibold text-slate-900">{build.storageSpec}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase text-slate-600">
                            Outcome
                          </span>
                          <span className="font-semibold text-emerald-700">
                            {build.outcomeMetric}
                          </span>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase text-slate-950 group-hover:text-amber-700">
                        Read build log <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </CircuitBlock>
      </div>
    );
  }

  // EXPERIENCE Page
  if (page === "experience") {
    return (
      <div>
        <CircuitBlock
          circuitId="mp-exp-hero"
          circuitCode="CKT-01 · BACKGROUND"
          energized={circuits.isEnergized("mp-exp-hero")}
          active={circuits.isActive("mp-exp-hero")}
        >
          <section className="bg-[#090D12] spec-grid-bg py-14">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                Experience &amp; Credentials
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white max-w-3xl mb-4">
                Field history, engineering standards, and technical focus.
              </h1>
            </div>
          </section>
        </CircuitBlock>

        <CircuitBlock
          circuitId="mp-exp-body"
          circuitCode="CKT-02 · TIMELINE"
          energized={circuits.isEnergized("mp-exp-body")}
          active={circuits.isActive("mp-exp-body")}
        >
          <section className="py-14 bg-[#0C1118] border-t border-slate-800">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7">
                <p className="text-slate-300 leading-relaxed max-w-[64ch] mb-10">{PROFILE.extendedBio}</p>
                <div className="space-y-8 border-l border-slate-800 pl-6">
                  {CAREER_TIMELINE.map((item) => (
                    <div key={item.period} className="relative">
                      <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-amber-400 ring-4 ring-[#0C1118]" />
                      <p className="font-mono text-xs text-amber-400">{item.period}</p>
                      <h2 className="text-lg font-bold text-white mt-1">{item.role}</h2>
                      <p className="text-xs font-mono text-slate-400 mb-2">
                        {item.organization}
                      </p>
                      <p className="text-sm text-slate-300 mb-3">{item.summary}</p>
                      <ul className="space-y-1.5 text-xs text-slate-400">
                        {item.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span className="text-amber-500">›</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#06090D]">
                  <img
                    src={HERO_SOLAR_IMG}
                    alt="Solar field installation by Aderoju Energy Systems LTD"
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    className="w-full aspect-[4/4] object-cover"
                  />
                </div>

                <div className="rounded-2xl border border-slate-800 bg-[#090D12] p-6">
                  <div className="flex items-center gap-2 text-amber-400 mb-4">
                    <Award className="h-4 w-4" />
                    <h3 className="font-mono text-xs uppercase tracking-wider">
                      Credentials &amp; Standards
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-300">
                    {CREDENTIALS.map((c) => (
                      <li key={c} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-[#090D12] p-6">
                  <div className="flex items-center gap-2 text-amber-400 mb-4">
                    <Cpu className="h-4 w-4" />
                    <h3 className="font-mono text-xs uppercase tracking-wider">
                      Hardware Ecosystem
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {HARDWARE_ECOSYSTEM.map((b) => (
                      <span
                        key={b}
                        className="rounded-md border border-slate-800 bg-[#0E141B] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </CircuitBlock>
      </div>
    );
  }

  // SANDBOX Page
  if (page === "sandbox") {
    return (
      <div>
        <CircuitBlock
          circuitId="mp-sandbox-hero"
          circuitCode="CKT-01 · SIZING"
          energized={circuits.isEnergized("mp-sandbox-hero")}
          active={circuits.isActive("mp-sandbox-hero")}
        >
          <section className="bg-[#090D12] spec-grid-bg py-14">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
                Engineering Reference Tool
              </p>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white max-w-3xl mb-4">
                Hybrid solar sizing sandbox.
              </h1>
              <p className="text-slate-400 max-w-2xl">
                A transparent look at the load, autonomy, battery, and DC bus calculations behind
                my residential and commercial system designs.
              </p>
            </div>
          </section>
        </CircuitBlock>

        <CircuitBlock
          circuitId="mp-sandbox-tool"
          circuitCode="CKT-02 · CALCULATOR"
          voltageLabel="MPPT CALC"
          energized={circuits.isEnergized("mp-sandbox-tool")}
          active={circuits.isActive("mp-sandbox-tool")}
        >
          <section className="py-14 bg-[#0C1118] border-t border-slate-800">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <SizingSandbox />
            </div>
          </section>
        </CircuitBlock>
      </div>
    );
  }

  // CONTACT Page
  return (
    <div>
      <CircuitBlock
        circuitId="mp-contact-hero"
        circuitCode="CKT-01 · CONNECT"
        energized={circuits.isEnergized("mp-contact-hero")}
        active={circuits.isActive("mp-contact-hero")}
      >
        <section className="bg-[#090D12] spec-grid-bg py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2">
              Direct Contact
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white max-w-3xl mb-4">
              Get in touch with {PROFILE.fullName}.
            </h1>
            <p className="text-slate-400 max-w-2xl">
              Reach out directly for engineering advisory, partnerships, or speaking. For formal
              installations and quotes, use my company website below.
            </p>
          </div>
        </section>
      </CircuitBlock>

      <CircuitBlock
        circuitId="mp-contact-body"
        circuitCode="CKT-02 · CHANNELS"
        energized={circuits.isEnergized("mp-contact-body")}
        active={circuits.isActive("mp-contact-body")}
      >
        <section className="py-14 bg-[#0C1118] border-t border-slate-800">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#090D12] p-8 space-y-5">
              <h2 className="text-xl font-bold text-white">Personal channels</h2>
              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-slate-200 hover:text-amber-400"
                >
                  <Mail className="h-4 w-4 text-amber-400" />
                  <span className="font-mono">{PROFILE.email}</span>
                </a>
                <a
                  href={`https://wa.me/${PROFILE.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-slate-200 hover:text-emerald-400"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span className="font-mono">{PROFILE.phone} (WhatsApp)</span>
                </a>
                <a
                  href={PROFILE.tiktokUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-slate-200 hover:text-amber-400"
                >
                  <PlayCircle className="h-4 w-4 text-amber-400" />
                  <span>TikTok ({PROFILE.tiktokHandle})</span>
                </a>
                <div className="flex items-center gap-3 text-slate-400">
                  <MapPin className="h-4 w-4 text-amber-400" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-8 flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-4">
                  <Building2 className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-bold text-white mb-2">
                  Project quotes &amp; installations
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  Full site audits, residential and commercial solar builds, and maintenance
                  contracts run through {PROFILE.companyName}.
                </p>
              </div>
              <a
                href={PROFILE.companyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-amber-400 transition"
              >
                Go to {PROFILE.companyName}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </CircuitBlock>
    </div>
  );
}

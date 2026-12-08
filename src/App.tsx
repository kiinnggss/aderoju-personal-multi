import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Menu, RotateCcw, X, Zap } from "lucide-react";
import { useLivePortfolio } from "./data/useLivePortfolio";
import { MultiPagePersonal, type PersonalPageRoute } from "./pages/MultiPagePersonal";
import { SolarBusLayer, type SolarStage } from "./components/SolarBusLayer";
import { StudioChrome } from "./components/StudioMotion";

const VALID_PAGES: PersonalPageRoute[] = [
  "home",
  "builds",
  "experience",
  "sandbox",
  "contact",
];

function parseHash(): { page: PersonalPageRoute; slug: string | null } {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const parts = raw.split("/").filter(Boolean);
  const candidate = parts[0] as PersonalPageRoute | undefined;
  const page = candidate && VALID_PAGES.includes(candidate) ? candidate : "home";
  const slug = page === "builds" && parts[1] ? parts[1] : null;
  return { page, slug };
}

function getCircuitIds(page: PersonalPageRoute, slug: string | null): string[] {
  if (page === "builds" && slug) return ["mp-build-hero", "mp-build-body"];
  switch (page) {
    case "home":
      return ["mp-home-hero", "mp-home-disciplines", "mp-home-builds", "mp-home-sandbox"];
    case "builds":
      return ["mp-builds-hero", "mp-builds-grid"];
    case "experience":
      return ["mp-exp-hero", "mp-exp-body"];
    case "sandbox":
      return ["mp-sandbox-hero", "mp-sandbox-tool"];
    case "contact":
      return ["mp-contact-hero", "mp-contact-body"];
  }
}

export default function App() {
  const { profile } = useLivePortfolio();
  const initial = parseHash();
  const [page, setPage] = useState<PersonalPageRoute>(initial.page);
  const [buildSlug, setBuildSlug] = useState<string | null>(initial.slug);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 32);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [page, buildSlug]);

  const [solarStage, setSolarStage] = useState<SolarStage>(0);
  const [energizedIds, setEnergizedIds] = useState<Set<string>>(new Set());
  const [activeCircuitId, setActiveCircuitId] = useState<string | null>(null);
  const [statusText, setStatusText] = useState("PV ARRAY · 6.6 kWp");
  const [isBusy, setIsBusy] = useState(true);
  const [replayNonce, setReplayNonce] = useState(0);

  const timersRef = useRef<number[]>([]);
  const busReadyRef = useRef(false);
  const queueRef = useRef<string[]>([]);
  const queuedSetRef = useRef<Set<string>>(new Set());
  const energizedRef = useRef<Set<string>>(new Set());
  const processingRef = useRef(false);

  const circuitIds = useMemo(() => getCircuitIds(page, buildSlug), [page, buildSlug]);

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  const processQueue = useCallback(() => {
    if (!busReadyRef.current || processingRef.current) return;
    const nextId = queueRef.current.shift();
    if (!nextId) {
      setActiveCircuitId(null);
      setIsBusy(false);
      setStatusText(
        energizedRef.current.size >= circuitIds.length
          ? "GRID ONLINE · 230V AC"
          : "SCROLL TO ENERGIZE"
      );
      return;
    }

    if (energizedRef.current.has(nextId)) {
      processQueue();
      return;
    }

    processingRef.current = true;
    setIsBusy(true);
    setActiveCircuitId(nextId);
    const idx = Math.max(0, circuitIds.indexOf(nextId)) + 1;
    setStatusText(`ENERGIZING CKT-${String(idx).padStart(2, "0")}`);

    const t1 = window.setTimeout(() => {
      energizedRef.current.add(nextId);
      setEnergizedIds(new Set(energizedRef.current));
    }, 220);

    const t2 = window.setTimeout(() => {
      processingRef.current = false;
      processQueue();
    }, 420);

    timersRef.current.push(t1, t2);
  }, [circuitIds]);

  const enqueueCircuit = useCallback(
    (cid: string) => {
      if (energizedRef.current.has(cid) || queuedSetRef.current.has(cid)) return;
      queuedSetRef.current.add(cid);
      queueRef.current.push(cid);
      processQueue();
    },
    [processQueue]
  );

  useEffect(() => {
    clearTimers();
    busReadyRef.current = false;
    queueRef.current = [];
    queuedSetRef.current = new Set();
    energizedRef.current = new Set();
    processingRef.current = false;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion && replayNonce === 0) {
      busReadyRef.current = true;
      energizedRef.current = new Set(circuitIds);
      setSolarStage(4);
      setEnergizedIds(new Set(circuitIds));
      setActiveCircuitId(null);
      setStatusText("GRID ONLINE · 230V AC");
      setIsBusy(false);
      return;
    }

    setSolarStage(0);
    setEnergizedIds(new Set());
    setActiveCircuitId(null);
    setIsBusy(true);
    setStatusText("PV ARRAY · 6.6 kWp");

    const schedule = (ms: number, fn: () => void) => {
      timersRef.current.push(window.setTimeout(fn, ms));
    };

    schedule(50, () => {
      setSolarStage(1);
      setStatusText("PV ARRAY · ONLINE");
    });
    schedule(180, () => {
      setSolarStage(2);
      setStatusText("MPPT · DC LOCK");
    });
    schedule(310, () => {
      setSolarStage(3);
      setStatusText("LiFePO4 · BUS READY");
    });
    schedule(440, () => {
      setSolarStage(4);
      setStatusText("INVERTER · 230V AC");
      busReadyRef.current = true;
      if (circuitIds[0]) enqueueCircuit(circuitIds[0]);
      processQueue();
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cid = entry.target.getAttribute("data-circuit-target");
            if (cid) enqueueCircuit(cid);
          }
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
    );

    const raf = window.requestAnimationFrame(() => {
      document.querySelectorAll("[data-circuit-target]").forEach((node) => observer.observe(node));
    });

    return () => {
      window.cancelAnimationFrame(raf);
      observer.disconnect();
      clearTimers();
    };
  }, [circuitIds, replayNonce, enqueueCircuit, processQueue]);

  const handlePowerAll = () => {
    clearTimers();
    busReadyRef.current = true;
    queueRef.current = [];
    processingRef.current = false;
    energizedRef.current = new Set(circuitIds);
    setSolarStage(4);
    setEnergizedIds(new Set(circuitIds));
    setActiveCircuitId(null);
    setIsBusy(false);
    setStatusText("GRID ONLINE · 230V AC");
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setReplayNonce((n) => n + 1);
  };

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setPage(parsed.page);
      setBuildSlug(parsed.slug);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigateMulti = (nextPage: PersonalPageRoute, slug: string | null = null) => {
    setPage(nextPage);
    setBuildSlug(slug);
    setMobileMenuOpen(false);
    window.location.hash = slug ? `/${nextPage}/${slug}` : `/${nextPage}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const circuits = {
    isEnergized: (id: string) => energizedIds.has(id),
    isActive: (id: string) => activeCircuitId === id,
  };

  const navItems: Array<{ label: string; route: PersonalPageRoute }> = [
    { label: "Overview", route: "home" },
    { label: "Builds", route: "builds" },
    { label: "Experience", route: "experience" },
    { label: "Sandbox", route: "sandbox" },
    { label: "Connect", route: "contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#06090D] text-slate-100">
      <StudioChrome />
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          isScrolled
            ? "border-amber-500/30 bg-[#06090D]/80 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
            : "border-white/10 bg-[#06090D]/95 backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolled ? "min-h-[56px]" : "min-h-[70px]"
          }`}
        >
          <button
            type="button"
            onClick={() => navigateMulti("home")}
            className="flex items-center gap-2.5 text-left cursor-pointer shrink-0"
          >
            <div className="h-8 w-8 rounded-md bg-amber-500 text-slate-950 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.35)]">
              <Zap className="h-4 w-4 fill-current" />
            </div>
            <div>
              <span className="block font-display text-base font-extrabold uppercase tracking-wide text-white leading-none">
                {profile.name}
              </span>
              <span className="block font-mono text-[9.5px] uppercase tracking-widest text-amber-400/90 mt-0.5">
                Solar &amp; Electrical Engineer
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => navigateMulti(item.route)}
                className={`text-xs font-medium transition cursor-pointer ${
                  page === item.route ? "text-amber-400" : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <a
            href={profile.companyUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-slate-200 hover:border-amber-500/60 hover:text-white transition"
          >
            Company Site
            <ArrowUpRight className="h-3 w-3 text-amber-400" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden rounded-lg border border-white/15 p-1.5 text-slate-300 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div
          aria-hidden="true"
          className="absolute left-0 bottom-0 h-[2px] w-full origin-left bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-200 pointer-events-none"
          style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
        />

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-[#090D12] px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => navigateMulti(item.route)}
                className={`block w-full text-left rounded-lg px-3 py-2 text-sm cursor-pointer ${
                  page === item.route
                    ? "bg-amber-500/15 text-amber-400"
                    : "text-slate-200 hover:bg-slate-900"
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href={profile.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center justify-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-300"
            >
              Visit {profile.companyName}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </header>

      <SolarBusLayer
        activeCircuitId={activeCircuitId}
        solarStage={solarStage}
        energizedCount={energizedIds.size}
        totalCount={circuitIds.length}
        statusText={statusText}
        isBusy={isBusy}
        onPowerAll={handlePowerAll}
        onReplay={handleReplay}
      />

      <main className="flex-1">
        <MultiPagePersonal
          page={page}
          buildSlug={buildSlug}
          onNavigate={navigateMulti}
          circuits={circuits}
        />
      </main>

      <footer className="bg-[#05070B] border-t border-white/10 text-slate-400 pt-8 pb-20 sm:pb-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-xs">
          <span>
            © {new Date().getFullYear()} {profile.fullName} · {profile.title}
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400 hover:text-amber-300 transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Build
            </button>
            <a
              href={profile.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-amber-400 hover:text-amber-300"
            >
              {profile.companyName}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

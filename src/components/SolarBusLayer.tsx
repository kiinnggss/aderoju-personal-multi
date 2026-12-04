import { useEffect, useState } from "react";
import { Check, FastForward, RotateCcw, Zap } from "lucide-react";

export type SolarStage = 0 | 1 | 2 | 3 | 4;

interface SolarBusLayerProps {
  activeCircuitId: string | null;
  solarStage: SolarStage;
  energizedCount: number;
  totalCount: number;
  statusText: string;
  isBusy: boolean;
  onPowerAll: () => void;
  onReplay: () => void;
}

interface BusGeometry {
  targetY: number;
  targetX: number;
  railX: number;
  visible: boolean;
}

const STAGES = [
  { id: 1, label: "PV ARRAY" },
  { id: 2, label: "MPPT" },
  { id: 3, label: "LiFePO4" },
  { id: 4, label: "INVERTER" },
] as const;

function StageIcon({ id }: { id: 1 | 2 | 3 | 4 }) {
  if (id === 1) {
    return (
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="shrink-0">
        <rect x="2" y="3" width="12" height="10" stroke="currentColor" strokeWidth="1.2" />
        <line x1="6" y1="3" x2="6" y2="13" stroke="currentColor" strokeWidth="1" />
        <line x1="10" y1="3" x2="10" y2="13" stroke="currentColor" strokeWidth="1" />
        <line x1="2" y1="8" x2="14" y2="8" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }
  if (id === 2) {
    return (
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="shrink-0">
        <rect x="2.5" y="2.5" width="11" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
        <path d="M5 10.5L8 5.5L11 10.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === 3) {
    return (
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="shrink-0">
        <rect x="2" y="4.5" width="10.5" height="7" rx="1" stroke="currentColor" strokeWidth="1.2" />
        <line x1="14" y1="6.5" x2="14" y2="9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="5" y1="8" x2="9.5" y2="8" stroke="currentColor" strokeWidth="1.2" />
        <line x1="7.25" y1="5.75" x2="7.25" y2="10.25" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <rect x="2" y="2.5" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4.5 8C5.5 5.5 7 5.5 8 8C9 10.5 10.5 10.5 11.5 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function SolarBusLayer({
  activeCircuitId,
  solarStage,
  energizedCount,
  totalCount,
  statusText,
  isBusy,
  onPowerAll,
  onReplay,
}: SolarBusLayerProps) {
  const [bus, setBus] = useState<BusGeometry>({
    targetY: 160,
    targetX: 48,
    railX: 16,
    visible: false,
  });

  const allEnergized = energizedCount >= totalCount && totalCount > 0;

  useEffect(() => {
    if (!activeCircuitId) {
      setBus((prev) => ({ ...prev, visible: false }));
      return;
    }

    const update = () => {
      const el = document.querySelector(`[data-circuit-target="${activeCircuitId}"]`);
      if (!el) {
        setBus((prev) => ({ ...prev, visible: false }));
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight || rect.height === 0) {
        setBus((prev) => ({ ...prev, visible: false }));
        return;
      }
      const railX = window.innerWidth >= 1024 ? 18 : 10;
      const targetX = Math.max(railX + 18, Math.min(rect.left + 20, railX + 44));
      const targetY = Math.max(
        96,
        Math.min(window.innerHeight - 60, Math.round(rect.top + Math.min(68, rect.height * 0.25)))
      );
      setBus({ targetY, targetX, railX, visible: true });
    };

    const raf = window.requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [activeCircuitId]);

  return (
    <>
      {/* Slim Solar Schematic Strip */}
      <div className="border-b border-slate-800/80 bg-[#06090D] text-slate-300">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {STAGES.map((stage, idx) => {
              const lit = solarStage >= stage.id;
              return (
                <div key={stage.id} className="flex items-center gap-1.5 shrink-0">
                  <div
                    className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[9.5px] transition-all duration-300 ${
                      lit
                        ? "border-amber-500/50 bg-amber-500/10 text-amber-300"
                        : "border-slate-800 bg-slate-900/50 text-slate-500"
                    }`}
                  >
                    <StageIcon id={stage.id} />
                    <span className="font-semibold">{stage.label}</span>
                  </div>
                  {idx < STAGES.length - 1 && (
                    <span
                      className={`h-[1px] w-2.5 sm:w-4 transition-colors duration-300 ${
                        solarStage > stage.id ? "bg-amber-500" : "bg-slate-800"
                      }`}
                    />
                  )}
                </div>
              );
            })}
            <span
              className={`h-[1px] w-2.5 sm:w-4 transition-colors duration-300 ${
                energizedCount > 0 ? "bg-emerald-500" : "bg-slate-800"
              }`}
            />
            <div
              className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[9.5px] transition-all duration-300 shrink-0 ${
                allEnergized
                  ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-300"
                  : energizedCount > 0
                    ? "border-amber-500/50 bg-amber-500/10 text-amber-300"
                    : "border-slate-800 bg-slate-900/50 text-slate-500"
              }`}
            >
              <Zap className="h-2.5 w-2.5" />
              <span className="font-semibold">
                LOADS {energizedCount}/{totalCount}
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-1.5 font-mono text-[9.5px] text-slate-400 shrink-0">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                allEnergized ? "bg-emerald-400" : "bg-amber-400 animate-pulse"
              }`}
            />
            <span>{allEnergized ? "BUS ONLINE · 230V AC 50Hz" : statusText}</span>
          </div>
        </div>
      </div>

      {/* Live Orthogonal Copper/Amber Bus Trace Overlay */}
      {bus.visible && isBusy && (
        <svg
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 h-full w-full"
        >
          <path
            d={`M ${bus.railX} 86 L ${bus.railX} ${bus.targetY} L ${bus.targetX} ${bus.targetY}`}
            fill="none"
            stroke="rgba(245, 158, 11, 0.35)"
            strokeWidth="2"
            strokeLinejoin="miter"
          />
          <path
            d={`M ${bus.railX} 86 L ${bus.railX} ${bus.targetY} L ${bus.targetX} ${bus.targetY}`}
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.2"
            strokeDasharray="10 26"
            strokeLinecap="square"
            className="animate-bus-flow"
          />
          <rect
            x={bus.railX - 2.5}
            y={bus.targetY - 2.5}
            width="5"
            height="5"
            fill="#F59E0B"
          />
          <circle cx={bus.targetX} cy={bus.targetY} r="4" fill="#F59E0B" />
          <circle
            key={activeCircuitId}
            cx={bus.targetX}
            cy={bus.targetY}
            r="6"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="1.5"
            className="animate-terminal-ping"
            style={{ transformOrigin: `${bus.targetX}px ${bus.targetY}px` }}
          />
        </svg>
      )}

      {/* Compact Bottom-Right Commissioning Telemetry Pill */}
      <div className="fixed right-4 bottom-4 z-40">
        <div className="flex items-center gap-2.5 rounded-full border border-amber-500/35 bg-[#090D12]/95 px-3.5 py-2 text-[11px] text-slate-200 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.55)]">
          <span className="relative flex h-2 w-2">
            {!allEnergized ? (
              <>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
              </>
            ) : (
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            )}
          </span>

          <span className="font-mono text-[10.5px] text-slate-300 hidden sm:inline">
            {statusText}
          </span>

          <span className="font-mono text-[10.5px] font-semibold text-amber-400">
            {energizedCount}/{totalCount} CKT
          </span>

          {!allEnergized ? (
            <button
              type="button"
              onClick={onPowerAll}
              className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-medium text-amber-200 hover:bg-amber-500/20 hover:text-white transition cursor-pointer"
            >
              <FastForward className="h-2.5 w-2.5 text-amber-400" />
              Power all
            </button>
          ) : (
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-[10px] font-medium text-slate-200 hover:border-amber-500/60 hover:text-white transition cursor-pointer"
            >
              <RotateCcw className="h-2.5 w-2.5 text-amber-400" />
              Replay
            </button>
          )}

          {allEnergized && <Check className="h-3.5 w-3.5 text-emerald-400" />}
        </div>
      </div>
    </>
  );
}

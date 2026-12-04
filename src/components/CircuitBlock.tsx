import type { ReactNode } from "react";

interface CircuitBlockProps {
  circuitId: string;
  circuitCode: string;
  energized: boolean;
  active: boolean;
  voltageLabel?: string;
  children: ReactNode;
  className?: string;
}

export function CircuitBlock({
  circuitId,
  circuitCode,
  energized,
  active,
  voltageLabel = "230V AC",
  children,
  className = "",
}: CircuitBlockProps) {
  return (
    <div
      data-circuit-target={circuitId}
      className={`relative transition-all duration-500 ${
        !energized && !active ? "circuit-standby" : ""
      } ${active ? "circuit-energizing" : ""} ${className}`}
    >
      {active && (
        <>
          <span className="pointer-events-none absolute top-0 left-0 z-30 h-2.5 w-2.5 border-t-2 border-l-2 border-amber-400" />
          <span className="pointer-events-none absolute top-0 right-0 z-30 h-2.5 w-2.5 border-t-2 border-r-2 border-amber-400" />
          <span className="pointer-events-none absolute bottom-0 left-0 z-30 h-2.5 w-2.5 border-b-2 border-l-2 border-amber-400" />
          <span className="pointer-events-none absolute bottom-0 right-0 z-30 h-2.5 w-2.5 border-b-2 border-r-2 border-amber-400" />
        </>
      )}

      {(!energized || active) && (
        <div
          className={`pointer-events-none absolute top-3 right-4 z-30 inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider shadow-sm ${
            active
              ? "border-amber-400 bg-amber-400 text-slate-950"
              : "border-amber-500/35 bg-[#090D12]/95 text-amber-400/90"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              active ? "bg-slate-950 animate-pulse" : "bg-amber-500/60"
            }`}
          />
          {active
            ? `${circuitCode} · ENERGIZING · ${voltageLabel}`
            : `${circuitCode} · STANDBY · 0V`}
        </div>
      )}

      <div
        className={`transition-all duration-500 ease-out ${
          energized
            ? "opacity-100 translate-y-0 blur-0"
            : active
              ? "opacity-80 translate-y-0.5 blur-[0.3px]"
              : "opacity-25 translate-y-1.5 blur-[1.2px] saturate-50"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

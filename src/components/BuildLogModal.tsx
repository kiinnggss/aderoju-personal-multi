import { CheckCircle2, MapPin, ShieldCheck, X } from "lucide-react";
import type { EngineeringBuild } from "../data/personalData";

interface BuildLogModalProps {
  build: EngineeringBuild | null;
  onClose: () => void;
}

export function BuildLogModal({ build, onClose }: BuildLogModalProps) {
  if (!build) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-800 bg-[#0E141B] text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close build log"
          className="absolute right-4 top-4 z-10 rounded-full bg-black/75 p-2 text-slate-200 hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-slate-950">
          <img src={build.image} alt={build.title} className="h-full w-full object-cover" />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400 mb-2">
            <span className="rounded bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-amber-300">
              {build.category}
            </span>
            <span>·</span>
            <span className="text-slate-300">{build.role}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {build.location}
            </span>
            <span>·</span>
            <span>{build.year}</span>
          </div>

          <h3 className="text-2xl font-bold text-white mb-5">{build.title}</h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: "Inverter / Main", value: build.inverterSpec },
              { label: "Storage / Gear", value: build.storageSpec },
              { label: "Solar / Scope", value: build.solarSpec },
              { label: "Outcome", value: build.outcomeMetric },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-lg border border-slate-800 bg-[#090D12] p-3"
              >
                <p className="font-mono text-[10px] uppercase text-slate-500">{s.label}</p>
                <p className="font-mono text-xs sm:text-sm font-semibold text-white mt-1">
                  {s.value}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-sm text-slate-300 leading-relaxed mb-6">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-amber-400 mb-1">
                Site Constraints
              </h4>
              <p>{build.constraints}</p>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-amber-400 mb-1">
                Engineering Decisions
              </h4>
              <p>{build.engineeringDecisions}</p>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-amber-400 mb-1">
                Measured Result
              </h4>
              <p>{build.measuredResult}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-800 bg-[#090D12] p-4">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3">
                Hardware Stack
              </h4>
              <ul className="space-y-2 text-sm text-slate-300">
                {build.hardwareStack.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#090D12] p-4">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3">
                Commissioning Sign-Off
              </h4>
              <ul className="space-y-2 text-sm text-slate-300">
                {build.commissioningChecks.map((check) => (
                  <li key={check} className="flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

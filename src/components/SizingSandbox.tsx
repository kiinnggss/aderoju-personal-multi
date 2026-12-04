import { useMemo, useState } from "react";
import { BatteryCharging, Check, Copy, Cpu, RotateCcw, Sliders, Sun, Zap } from "lucide-react";
import { SANDBOX_APPLIANCES } from "../data/personalData";

const PRESETS: Record<string, { label: string; hours: number; qty: Record<string, number> }> = {
  flat: {
    label: "2-Bed Flat",
    hours: 10,
    qty: {
      "led-lights": 8,
      fans: 3,
      tv: 1,
      fridge: 1,
      network: 2,
      workstations: 0,
      "inverter-ac": 0,
      pump: 0,
    },
  },
  duplex: {
    label: "4-Bed Duplex + AC",
    hours: 12,
    qty: {
      "led-lights": 14,
      fans: 5,
      tv: 2,
      fridge: 2,
      network: 2,
      workstations: 0,
      "inverter-ac": 2,
      pump: 1,
    },
  },
  clinic: {
    label: "Clinic / Office",
    hours: 8,
    qty: {
      "led-lights": 16,
      fans: 4,
      tv: 1,
      fridge: 1,
      network: 3,
      workstations: 6,
      "inverter-ac": 2,
      pump: 0,
    },
  },
};

export function SizingSandbox() {
  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    for (const item of SANDBOX_APPLIANCES) init[item.id] = item.defaultQty;
    return init;
  });
  const [backupHours, setBackupHours] = useState(10);
  const [copied, setCopied] = useState(false);

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, Math.min(30, (prev[id] ?? 0) + delta)),
    }));
  };

  const applyPreset = (key: string) => {
    const preset = PRESETS[key];
    if (!preset) return;
    setQuantities({ ...preset.qty });
    setBackupHours(preset.hours);
  };

  const reset = () => {
    const init: Record<string, number> = {};
    for (const item of SANDBOX_APPLIANCES) init[item.id] = item.defaultQty;
    setQuantities(init);
    setBackupHours(10);
  };

  const spec = useMemo(() => {
    let peakWatts = 0;
    for (const item of SANDBOX_APPLIANCES) {
      peakWatts += (quantities[item.id] ?? 0) * item.watts;
    }

    const avgWatts = Math.round(peakWatts * 0.78);
    const kvaRaw = peakWatts / 0.8 / 1000;
    const tiers = [1.5, 2.5, 3.5, 5, 8, 10, 12, 15, 20, 30];
    const inverterKva = peakWatts === 0 ? 0 : tiers.find((t) => t >= kvaRaw * 1.15) ?? 30;

    // Voltage-accurate bus selection matching real solar engineering practice
    let busVoltage = 48;
    let busLabel = "48V DC";
    let phaseLabel = "1-Phase 230V Hybrid";
    let moduleKwh = 5.12;
    let usablePerModule = 4.2;

    if (inverterKva === 0) {
      busVoltage = 0;
      busLabel = "-";
      phaseLabel = "Select loads";
      moduleKwh = 0;
      usablePerModule = 1;
    } else if (inverterKva <= 1.5) {
      busVoltage = 12;
      busLabel = "12V DC";
      phaseLabel = "1-Phase 230V Inverter";
      moduleKwh = 1.28;
      usablePerModule = 1.05;
    } else if (inverterKva <= 3.5) {
      busVoltage = 24;
      busLabel = "24V DC";
      phaseLabel = "1-Phase 230V Hybrid";
      moduleKwh = 2.56;
      usablePerModule = 2.1;
    } else if (inverterKva <= 12) {
      busVoltage = 48;
      busLabel = "48V DC";
      phaseLabel = "1-Phase 230V Hybrid";
      moduleKwh = 5.12;
      usablePerModule = 4.2;
    } else if (inverterKva === 15) {
      busVoltage = 48;
      busLabel = "48V DC";
      phaseLabel = "3-Phase 400V Hybrid";
      moduleKwh = 5.12;
      usablePerModule = 4.2;
    } else {
      busVoltage = 256;
      busLabel = "HV DC (256V+)";
      phaseLabel = "3-Phase 400V HV Hybrid";
      moduleKwh = 5.12;
      usablePerModule = 4.3;
    }

    const kwhNeeded = (avgWatts * backupHours) / 1000;
    const batteryModules =
      peakWatts === 0 ? 0 : Math.max(1, Math.ceil(kwhNeeded / usablePerModule));
    const batteryKwh = Number((batteryModules * moduleKwh).toFixed(2));

    const panelCount =
      peakWatts === 0
        ? 0
        : Math.max(
            inverterKva <= 1.5 ? 2 : 4,
            Math.ceil((batteryKwh * 1000) / (550 * 4.5 * 0.78))
          );
    const solarKwp = Number(((panelCount * 550) / 1000).toFixed(1));

    const dcCurrentA =
      busVoltage === 0 ? 0 : Math.round((inverterKva * 1000 * 0.8) / busVoltage);

    let cableGauge = "-";
    let dcBreaker = "-";
    if (dcCurrentA > 0) {
      if (busVoltage >= 200) {
        cableGauge = dcCurrentA <= 70 ? "16 mm² HV Cu" : "25 mm² HV Cu";
        dcBreaker = `${Math.ceil((dcCurrentA * 1.25) / 10) * 10}A HV DC`;
      } else if (dcCurrentA <= 85) {
        cableGauge = "25 mm² Cu";
        dcBreaker = "100A DC MCCB";
      } else if (dcCurrentA <= 130) {
        cableGauge = "35 mm² Cu";
        dcBreaker = "160A DC MCCB";
      } else if (dcCurrentA <= 185) {
        cableGauge = "50 mm² Cu";
        dcBreaker = "200A DC MCCB";
      } else {
        cableGauge = "70 mm² Cu (Parallel)";
        dcBreaker = "250A DC MCCB";
      }
    }

    const clipboardText = `Aderoju Engineering Sizing Sandbox | Peak: ${peakWatts}W (0.78 diversity: ${avgWatts}W) | Backup: ${backupHours}h | Inverter: ${inverterKva} kVA (${phaseLabel}) | Storage: ${batteryKwh} kWh LiFePO4 (${batteryModules}x ${moduleKwh} kWh · ${busLabel}) | Solar: ${panelCount}x 550W (${solarKwp} kWp) | DC Bus: ${dcCurrentA}A · ${cableGauge} · ${dcBreaker}`;

    return {
      peakWatts,
      avgWatts,
      inverterKva,
      busLabel,
      phaseLabel,
      moduleKwh,
      batteryModules,
      batteryKwh,
      panelCount,
      solarKwp,
      dcCurrentA,
      cableGauge,
      dcBreaker,
      clipboardText,
    };
  }, [quantities, backupHours]);

  const copySpec = async () => {
    try {
      await navigator.clipboard.writeText(spec.clipboardText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0D131A] overflow-hidden">
      <div className="border-b border-slate-800 px-6 py-4 sm:px-7 flex flex-wrap items-center justify-between gap-4 bg-[#101822]">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Sliders className="h-4 w-4" />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
              Engineering Sandbox
            </p>
            <h3 className="text-base sm:text-lg font-bold text-white">
              How I Size Hybrid Solar &amp; Inverter Systems
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {Object.entries(PRESETS).map(([key, p]) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-amber-500/60 hover:text-white transition cursor-pointer"
            >
              {p.label}
            </button>
          ))}
          <button
            type="button"
            onClick={reset}
            aria-label="Reset sandbox"
            className="rounded-md border border-slate-700 bg-slate-900 p-1.5 text-slate-400 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12">
        <div className="lg:col-span-7 p-6 sm:p-7 border-b lg:border-b-0 lg:border-r border-slate-800">
          <div className="flex items-center justify-between mb-3 text-xs font-mono text-slate-400">
            <span>CONNECTED LOADS</span>
            <span>QTY × WATTS</span>
          </div>

          <div className="divide-y divide-slate-800/80">
            {SANDBOX_APPLIANCES.map((item) => {
              const qty = quantities[item.id] ?? 0;
              return (
                <div key={item.id} className="py-2.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-100">{item.name}</p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {item.watts}W · {item.category}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -1)}
                      className="h-7 w-7 rounded border border-slate-700 bg-slate-900 font-mono text-sm text-slate-200 hover:border-amber-500/70 cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-7 text-center font-mono text-sm font-semibold text-white">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1)}
                      className="h-7 w-7 rounded border border-slate-700 bg-slate-900 font-mono text-sm text-slate-200 hover:border-amber-500/70 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="sandbox-hours" className="text-xs font-mono uppercase text-slate-300">
                Autonomy Target
              </label>
              <span className="font-mono text-sm font-semibold text-amber-400">
                {backupHours} hours
              </span>
            </div>
            <input
              id="sandbox-hours"
              type="range"
              min={4}
              max={24}
              step={2}
              value={backupHours}
              onChange={(e) => setBackupHours(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-7 bg-[#090D12] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                Computed Architecture
              </p>
              <span className="rounded bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                {spec.busLabel}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs mb-1">
                  <Zap className="h-3.5 w-3.5" />
                  <span className="text-slate-400">Peak Load</span>
                </div>
                <p className="font-mono text-lg font-bold text-white">
                  {spec.peakWatts.toLocaleString()}W
                </p>
                <p className="font-mono text-[10px] text-slate-500">
                  0.78 div · {spec.avgWatts}W avg
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs mb-1">
                  <Cpu className="h-3.5 w-3.5" />
                  <span className="text-slate-400">Inverter</span>
                </div>
                <p className="font-mono text-lg font-bold text-white">
                  {spec.inverterKva} kVA
                </p>
                <p className="font-mono text-[10px] text-slate-500">{spec.phaseLabel}</p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs mb-1">
                  <BatteryCharging className="h-3.5 w-3.5" />
                  <span className="text-slate-400">LiFePO4</span>
                </div>
                <p className="font-mono text-lg font-bold text-white">{spec.batteryKwh} kWh</p>
                <p className="font-mono text-[10px] text-slate-500">
                  {spec.batteryModules} × {spec.moduleKwh} kWh
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs mb-1">
                  <Sun className="h-3.5 w-3.5" />
                  <span className="text-slate-400">PV Array</span>
                </div>
                <p className="font-mono text-lg font-bold text-white">{spec.solarKwp} kWp</p>
                <p className="font-mono text-[10px] text-slate-500">
                  {spec.panelCount} × 550W panels
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-3.5 font-mono text-xs text-slate-300 space-y-1.5 mb-5">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">DC Bus &amp; Cable</span>
                <span className="text-amber-300 font-semibold">
                  {spec.dcCurrentA}A · {spec.cableGauge}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">DC Protection</span>
                <span className="text-slate-200">{spec.dcBreaker}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={spec.peakWatts === 0}
            onClick={copySpec}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs font-mono uppercase tracking-wider font-semibold text-amber-300 hover:bg-amber-500/20 disabled:opacity-40 transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                Spec Copied to Clipboard
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Engineering Spec
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

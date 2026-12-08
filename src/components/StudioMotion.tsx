import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUp, Expand, MapPin, X } from "lucide-react";
import { FIELD_GALLERY, type FieldGalleryItem } from "../data/bundledAssets";

function canUseFinePointer(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function StudioChrome() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 440);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed left-4 bottom-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#090D12]/90 text-amber-400 backdrop-blur-md shadow-lg transition-all duration-300 hover:border-amber-400/70 hover:text-amber-300 cursor-pointer ${
          showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </>
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canUseFinePointer() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={`spotlight-card ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export function FieldPhotoAccordion() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightbox, setLightbox] = useState<FieldGalleryItem | null>(null);

  return (
    <div>
      <div className="photo-accordion">
        {FIELD_GALLERY.map((item, idx) => {
          const expanded = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              onClick={() => setLightbox(item)}
              className={`photo-accordion-item group text-left cursor-pointer ${
                expanded ? "is-expanded" : ""
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                className={`absolute inset-0 transition-opacity duration-300 ${
                  expanded
                    ? "bg-gradient-to-t from-[#06090D]/92 via-[#06090D]/25 to-transparent"
                    : "bg-gradient-to-t from-[#06090D]/85 via-[#06090D]/45 to-[#06090D]/20"
                }`}
              />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="rounded bg-[#06090D]/80 border border-white/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber-300">
                  {item.code}
                </span>
                {expanded && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>

              <div className="absolute bottom-3.5 left-3.5 right-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-amber-400 truncate">
                  {item.spec}
                </p>
                <h3 className="text-lg sm:text-xl font-bold uppercase text-white leading-tight mt-0.5 truncate">
                  {item.title}
                </h3>
                <p
                  className={`mt-1 inline-flex items-center gap-1 text-xs text-slate-300 transition-opacity duration-300 ${
                    expanded ? "opacity-100" : "opacity-75 md:opacity-0"
                  }`}
                >
                  <MapPin className="h-3 w-3 text-amber-400" />
                  {item.location}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl overflow-hidden border border-white/15 bg-[#090D12] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close photo"
              className="absolute right-3 top-3 z-10 rounded-full bg-black/75 border border-white/15 p-2 text-slate-200 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
              <img
                src={lightbox.image}
                alt={lightbox.title}
                loading="eager"
                decoding="sync"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 sm:p-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                  {lightbox.code} · {lightbox.spec}
                </p>
                <h4 className="text-xl font-bold uppercase text-white mt-0.5">
                  {lightbox.title}
                </h4>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-amber-400" />
                {lightbox.location}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

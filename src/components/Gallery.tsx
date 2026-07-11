import { useCallback, useRef, useState } from "react";
import { useLang } from "../i18n/LangContext";
import { useReveal } from "../hooks/useReveal";
import { SectionTag } from "./SectionTag";
import { CareIron } from "./icons";
import "./Gallery.scss";

type FilterKey = "gilam" | "divan" | "palto" | "parda" | "krossovka" | "sumka";

const FILTERS: FilterKey[] = ["gilam", "divan", "palto", "parda", "krossovka", "sumka"];

const COLORS: Record<FilterKey, { bg: string; fg: string; fg2: string }> = {
  gilam: { bg: "#8c3b3b", fg: "#e8d9b8", fg2: "#3f5c5a" },
  divan: { bg: "#4e7a74", fg: "#dce8e3", fg2: "#37564f" },
  palto: { bg: "#a8794a", fg: "#e9dcc7", fg2: "#7d5732" },
  parda: { bg: "#d9cfb4", fg: "#f2ecdc", fg2: "#b3a685" },
  krossovka: { bg: "#dfe3e6", fg: "#ffffff", fg2: "#aab4bb" },
  sumka: { bg: "#7a4a2b", fg: "#a06a3f", fg2: "#5c3720" },
};

function Swatch({ variant }: { variant: FilterKey }) {
  const c = COLORS[variant];
  const pid = `p-${variant}`;
  return (
    <svg className="gallery__swatch" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300">
      <defs>
        {variant === "gilam" && (
          <pattern id={pid} width="50" height="50" patternUnits="userSpaceOnUse">
            <rect width="50" height="50" fill={c.bg} />
            <path d="M25 4l21 21-21 21L4 25z" fill="none" stroke={c.fg} strokeWidth="2.5" />
            <path d="M25 14l11 11-11 11-11-11z" fill={c.fg2} />
            <circle cx="25" cy="25" r="3.5" fill={c.fg} />
          </pattern>
        )}
        {variant === "divan" && (
          <pattern id={pid} width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="14" height="14" fill={c.bg} />
            <path d="M0 3.5h14M0 10.5h14" stroke={c.fg2} strokeWidth="2.4" />
            <path d="M3.5 0v14M10.5 0v14" stroke={c.fg} strokeWidth="1.4" opacity="0.5" />
          </pattern>
        )}
        {variant === "palto" && (
          <pattern id={pid} width="24" height="24" patternUnits="userSpaceOnUse">
            <rect width="24" height="24" fill={c.bg} />
            <path d="M0 24L12 12M12 12L24 24M0 12L12 0M12 0L24 12" stroke={c.fg2} strokeWidth="3" />
            <path d="M0 18L6 12M18 12l6 6M0 6l6-6M18 0l6 6" stroke={c.fg} strokeWidth="1" opacity="0.35" />
          </pattern>
        )}
        {variant === "parda" && (
          <pattern id={pid} width="46" height="300" patternUnits="userSpaceOnUse">
            <rect width="46" height="300" fill={c.bg} />
            <rect x="0" width="18" height="300" fill={c.fg} />
            <rect x="18" width="8" height="300" fill={c.fg2} opacity="0.55" />
          </pattern>
        )}
        {variant === "krossovka" && (
          <pattern id={pid} width="16" height="14" patternUnits="userSpaceOnUse">
            <rect width="16" height="14" fill={c.bg} />
            <circle cx="4" cy="3.5" r="2.1" fill={c.fg2} opacity="0.7" />
            <circle cx="12" cy="10.5" r="2.1" fill={c.fg2} opacity="0.7" />
            <circle cx="12" cy="3.5" r="1" fill={c.fg} />
            <circle cx="4" cy="10.5" r="1" fill={c.fg} />
          </pattern>
        )}
        {variant === "sumka" && (
          <pattern id={pid} width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill={c.bg} />
            <path d="M0 40L40 0M-10 10L10 -10M30 50L50 30" stroke={c.fg2} strokeWidth="2" />
            <circle cx="10" cy="10" r="1.1" fill={c.fg} opacity="0.6" />
            <circle cx="30" cy="30" r="1.1" fill={c.fg} opacity="0.6" />
            <circle cx="22" cy="6" r="0.8" fill={c.fg} opacity="0.4" />
          </pattern>
        )}
      </defs>
      <rect width="400" height="300" fill={`url(#${pid})`} />
    </svg>
  );
}

function Stains() {
  return (
    <svg className="gallery__stains" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 300" aria-hidden>
      <defs>
        <filter id="stain-blur">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>
      <g filter="url(#stain-blur)">
        <ellipse cx="120" cy="90" rx="46" ry="34" fill="#3a2a18" opacity="0.5" />
        <ellipse cx="150" cy="115" rx="26" ry="18" fill="#241a0e" opacity="0.4" />
        <ellipse cx="300" cy="200" rx="56" ry="38" fill="#4a3520" opacity="0.45" />
        <ellipse cx="70" cy="230" rx="30" ry="22" fill="#33261a" opacity="0.4" />
        <ellipse cx="250" cy="60" rx="22" ry="15" fill="#2c2013" opacity="0.35" />
      </g>
    </svg>
  );
}

export function Gallery() {
  const { t } = useLang();
  const ref = useReveal<HTMLDivElement>();
  const [filter, setFilter] = useState<FilterKey>("gilam");
  const [pos, setPos] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(2, Math.min(98, p)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(2, p - 4));
    if (e.key === "ArrowRight") setPos((p) => Math.min(98, p + 4));
  };

  return (
    <section className="section section--white" id="gallery">
      <div className="container">
        <div className="section-head">
          <SectionTag num="05" label={t.module} icon={<CareIron size={18} />} />
          <h2>{t.gallery.title}</h2>
          <p>{t.gallery.lead}</p>
        </div>

        <div className="gallery reveal" ref={ref}>
          <div className="gallery__filters" role="tablist">
            {FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                className={`gallery__filter ${filter === f ? "is-active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {t.gallery.filters[f]}
              </button>
            ))}
          </div>

          <div
            className="gallery__frame"
            ref={frameRef}
            onPointerDown={onPointerDown}
            onPointerMove={(e) => dragging.current && updateFromClientX(e.clientX)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          >
            {/* after (clean) */}
            <div className="gallery__side gallery__side--after">
              <Swatch variant={filter} />
            </div>
            {/* before (dirty), clipped */}
            <div
              className="gallery__side gallery__side--before"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <Swatch variant={filter} />
              <Stains />
            </div>

            <span className="gallery__badge gallery__badge--before mono">{t.gallery.before}</span>
            <span className="gallery__badge gallery__badge--after mono">{t.gallery.after}</span>

            <div
              className="gallery__handle"
              style={{ left: `${pos}%` }}
              role="slider"
              aria-label={t.gallery.hint}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(pos)}
              tabIndex={0}
              onKeyDown={onKeyDown}
            >
              <span className="gallery__handle-grip">⟨ ⟩</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SeaScholar LMS — shared UI component language
   ============================================================ */
import React, { useState, useEffect, useRef, useContext } from 'react';
import { IMG } from './data';

/* ---- Tweaks context (imagery / density / motion) ---- */
const TweakCtx = React.createContext({ photos: true, density: "spacious", motion: true });

/* ---- Authentic lucide icon, rendered as React SVG ---- */
function Icon({ name, size = 20, stroke = 2, className = "", style = {} }) {
  const node = (window.lucide && window.lucide.icons && window.lucide.icons[name]) || null;
  if (!node) return null;
  return React.createElement(
    "svg",
    {
      width: size, height: size, viewBox: "0 0 24 24", fill: "none",
      stroke: "currentColor", strokeWidth: stroke, strokeLinecap: "round",
      strokeLinejoin: "round", className, style, "aria-hidden": true,
    },
    node.map((child, i) => React.createElement(child[0], { key: i, ...child[1] }))
  );
}

/* ---- Buttons ---- */
function Button({ children, variant = "primary", size = "md", icon, iconRight, className = "", ...props }) {
  const sizes = {
    sm: "text-[13px] px-3.5 h-9 gap-1.5",
    md: "text-[14px] px-5 h-11 gap-2",
    lg: "text-[15px] px-6 h-12 gap-2",
  };
  const variants = {
    primary: "bg-navy text-white hover:bg-[#0c4a6e] shadow-soft hover:shadow-lift hover:-translate-y-0.5",
    teal: "bg-teal text-white hover:brightness-105 shadow-soft hover:shadow-lift hover:-translate-y-0.5",
    gold: "bg-gold text-[#3a2a12] hover:brightness-105 shadow-soft hover:-translate-y-0.5",
    outline: "bg-white text-ink border border-line hover:border-navy/30 hover:bg-mist",
    ghost: "bg-transparent text-muted hover:text-ink hover:bg-ink/5",
    subtle: "bg-navy/5 text-navy hover:bg-navy/10",
  };
  return (
    <button
      className={`inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 select-none active:translate-y-0 ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {icon && <Icon name={icon} size={size === "lg" ? 19 : 17} stroke={2.2} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === "lg" ? 19 : 17} stroke={2.2} />}
    </button>
  );
}

/* ---- Tag / pill ---- */
function Tag({ children, tone = "neutral", icon, className = "" }) {
  const tones = {
    neutral: "bg-ink/5 text-muted",
    navy: "bg-navy/8 text-navy",
    teal: "bg-teal/12 text-[#1d7878]",
    gold: "bg-gold/15 text-[#9a6a1f]",
    success: "bg-success/12 text-[#2c7d57]",
    warn: "bg-warn/12 text-[#b85733]",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-semibold tracking-tight ${tones[tone]} ${className}`}>
      {icon && <Icon name={icon} size={13} stroke={2.4} />}
      {children}
    </span>
  );
}

/* ---- Card ---- */
function Card({ children, className = "", hover = false, ...props }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-line shadow-soft ${hover ? "transition-all duration-300 hover:shadow-lift hover:-translate-y-1" : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

/* ---- Linear progress bar ---- */
function ProgressBar({ value, tone = "teal", className = "", height = 8 }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(value), 120);
    return () => clearTimeout(t);
  }, [value]);
  const fill = {
    teal: "linear-gradient(90deg,#2EA6A6,#3bb9b0)",
    navy: "linear-gradient(90deg,#0B3D5C,#2EA6A6)",
    gold: "linear-gradient(90deg,#E0A458,#eab574)",
    success: "linear-gradient(90deg,#3BA776,#4cc08a)",
  }[tone];
  return (
    <div className={`w-full rounded-full bg-ink/8 overflow-hidden ${className}`} style={{ height }}>
      <div
        className="h-full rounded-full transition-all duration-[900ms] ease-out"
        style={{ width: `${w}%`, background: fill }}
      />
    </div>
  );
}

/* ---- Circular progress ring (animated on mount) ---- */
function ProgressRing({ value, size = 56, stroke = 6, showLabel = true, tone = "teal", labelClass = "" }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setV(value), 150);
    return () => clearTimeout(t);
  }, [value]);
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c - (v / 100) * c;
  const gid = `ring-${tone}`;
  const stops = {
    teal: ["#2EA6A6", "#0B3D5C"],
    navy: ["#0B3D5C", "#2EA6A6"],
    gold: ["#E0A458", "#d98a3a"],
  }[tone];
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={stops[0]} />
            <stop offset="100%" stopColor={stops[1]} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#E8EBEF" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2} cy={size / 2} r={r} stroke={`url(#${gid})`} strokeWidth={stroke}
          fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off}
          style={{ transition: "stroke-dashoffset 1100ms cubic-bezier(.22,1,.36,1)" }}
        />
      </svg>
      {showLabel && (
        <span className={`absolute font-bold text-ink tabular-nums ${labelClass}`} style={{ fontSize: size * 0.26 }}>
          {Math.round(v)}<span className="text-[0.6em] font-semibold text-muted">%</span>
        </span>
      )}
    </div>
  );
}

/* ---- Course cover art: layered gradient + soft waves, themed by hue ---- */
function CourseCover({ hue = 196, title, className = "", compact = false, icon = "Ship" }) {
  const c1 = `hsl(${hue} 55% 22%)`;
  const c2 = `hsl(${hue - 14} 48% 34%)`;
  const c3 = `hsl(${hue + 8} 46% 46%)`;
  const wave = `hsl(${hue + 6} 50% 60%)`;
  const pos = /\b(absolute|fixed)\b/.test(className) ? "" : "relative";
  return (
    <div className={`${pos} overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, ${c1} 0%, ${c2} 55%, ${c3} 100%)` }}>
      {/* soft light blooms */}
      <div className="absolute -top-10 -right-8 w-40 h-40 rounded-full opacity-30 blur-2xl" style={{ background: wave }} />
      <div className="absolute -bottom-16 -left-6 w-44 h-44 rounded-full opacity-20 blur-2xl" style={{ background: "#ffffff" }} />
      {/* layered waves */}
      <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 400 120" preserveAspectRatio="none" style={{ height: compact ? 54 : 80 }}>
        <path d="M0 70 Q 60 40 120 64 T 240 60 T 400 56 V120 H0 Z" fill={wave} opacity="0.22" />
        <path d="M0 86 Q 70 58 150 80 T 300 78 T 400 74 V120 H0 Z" fill="#ffffff" opacity="0.10" />
      </svg>
      {/* watermark icon */}
      <div className="absolute top-3 right-3 text-white/25">
        <Icon name={icon} size={compact ? 26 : 34} stroke={1.6} />
      </div>
      {title && (
        <div className="absolute inset-0 flex items-end p-4">
          <h4 className={`text-white font-bold leading-tight tracking-tight ${compact ? "text-[15px]" : "text-lg"}`} style={{ textShadow: "0 1px 12px rgba(0,0,0,.25)" }}>
            {title}
          </h4>
        </div>
      )}
    </div>
  );
}

/* ---- Cover gradient helper (shared) ---- */
function coverGradient(hue = 196) {
  const c1 = `hsl(${hue} 55% 22%)`;
  const c2 = `hsl(${hue - 14} 48% 34%)`;
  const c3 = `hsl(${hue + 8} 46% 46%)`;
  return `linear-gradient(135deg, ${c1} 0%, ${c2} 55%, ${c3} 100%)`;
}

/* ---- Photo cover: real image over a gradient that shows if the image
   fails to load (offline / broken URL) — never a broken-image icon. ---- */
function PhotoCover({ imgKey, src, hue = 196, icon = "Ship", className = "", overlay = "soft", compact = false, children }) {
  const tw = useContext(TweakCtx);
  const [ok, setOk] = useState(true);
  const url = (tw.photos !== false) ? (src || (imgKey && IMG ? IMG[imgKey] : null)) : null;
  const wave = `hsl(${hue + 6} 50% 60%)`;
  const pos = /\b(absolute|fixed)\b/.test(className) ? "" : "relative";
  const overlays = {
    none: null,
    soft: "linear-gradient(to top, rgba(8,24,40,.55) 0%, rgba(8,24,40,.05) 45%, rgba(8,24,40,.18) 100%)",
    bottom: "linear-gradient(to top, rgba(8,24,40,.72) 0%, rgba(8,24,40,0) 55%)",
    even: "rgba(11,61,92,.34)",
  };
  return (
    <div className={`${pos} overflow-hidden ${className}`} style={{ background: coverGradient(hue) }}>
      {/* gradient-only decoration (visible when no/broken image) */}
      {(!url || !ok) && (
        <React.Fragment>
          <div className="absolute -top-10 -right-8 w-40 h-40 rounded-full opacity-30 blur-2xl" style={{ background: wave }} />
          <div className="absolute -bottom-16 -left-6 w-44 h-44 rounded-full opacity-20 blur-2xl" style={{ background: "#fff" }} />
          <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 400 120" preserveAspectRatio="none" style={{ height: compact ? 54 : 84 }}>
            <path d="M0 70 Q 60 40 120 64 T 240 60 T 400 56 V120 H0 Z" fill={wave} opacity="0.22" />
            <path d="M0 86 Q 70 58 150 80 T 300 78 T 400 74 V120 H0 Z" fill="#fff" opacity="0.10" />
          </svg>
          <div className="absolute top-3 right-3 text-white/25">
            <Icon name={icon} size={compact ? 26 : 34} stroke={1.6} />
          </div>
        </React.Fragment>
      )}
      {url && ok && (
        <img
          src={url} alt="" loading="lazy"
          onError={() => setOk(false)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      {overlay !== "none" && url && ok && (
        <div className="absolute inset-0" style={{ background: overlays[overlay] }} />
      )}
      {children}
    </div>
  );
}
/* ---- Page header (consistent across screens) ---- */
function PageHead({ eyebrow, title, subtitle, right, className = "" }) {
  return (
    <div className={`flex items-end justify-between gap-6 ${className}`}>
      <div className="min-w-0">
        {eyebrow && <div className="text-teal font-semibold text-[13px] tracking-wide mb-1.5 flex items-center gap-1.5">{eyebrow}</div>}
        <h1 className="text-[30px] leading-tight font-bold text-ink tracking-tight">{title}</h1>
        {subtitle && <p className="text-muted mt-1.5 text-[14.5px] max-w-[640px]">{subtitle}</p>}
      </div>
      {right && <div className="shrink-0 hidden sm:flex items-center gap-3">{right}</div>}
    </div>
  );
}

/* ---- Search input ---- */
function SearchInput({ value, onChange, placeholder = "Search…", className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <Icon name="Search" size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
      <input
        value={value} onChange={onChange} placeholder={placeholder}
        className="w-full h-11 pl-10 pr-4 rounded-xl border border-line bg-white text-[14px] text-ink placeholder:text-muted/70 focus:outline-none focus:border-teal focus:ring-4 focus:ring-teal/10 transition-all"
      />
    </div>
  );
}

/* ---- Filter chip (segmented) ---- */
function FilterChip({ active, onClick, children, icon }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-[13px] font-semibold transition-all whitespace-nowrap ${
        active ? "bg-navy text-white shadow-soft" : "bg-white border border-line text-muted hover:text-ink hover:border-navy/25"
      }`}
    >
      {icon && <Icon name={icon} size={14} stroke={2.2} />}
      {children}
    </button>
  );
}

function StatTile({ icon, value, label, tone = "navy", delta }) {
  const tones = {
    navy: "bg-navy/8 text-navy",
    teal: "bg-teal/12 text-teal",
    gold: "bg-gold/15 text-[#b07d2c]",
    success: "bg-success/12 text-success",
  };
  return (
    <Card className="p-5 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl grid place-items-center shrink-0 ${tones[tone]}`}>
        <Icon name={icon} size={22} stroke={2} />
      </div>
      <div className="min-w-0">
        <div className="text-2xl font-bold text-ink leading-none tabular-nums">{value}</div>
        <div className="text-[13px] text-muted mt-1 truncate">{label}</div>
        {delta && <div className="text-[12px] text-success font-semibold mt-0.5">{delta}</div>}
      </div>
    </Card>
  );
}

/* ---- Module type meta ---- */
const MODULE_META = {
  video: { icon: "Play", label: "Video", tone: "teal" },
  reading: { icon: "BookOpen", label: "Reading", tone: "navy" },
  quiz: { icon: "ClipboardCheck", label: "Quiz", tone: "gold" },
};

/* ---- Refined confetti (canvas, restrained) ---- */
function Confetti({ run }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!run) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let raf;
    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
    };
    resize();
    const colors = ["#E0A458", "#2EA6A6", "#0B3D5C", "#3BA776", "#eab574"];
    const W = canvas.width, H = canvas.height;
    const pieces = Array.from({ length: 90 }, () => ({
      x: Math.random() * W,
      y: -Math.random() * H * 0.5,
      r: (Math.random() * 5 + 3) * dpr,
      c: colors[(Math.random() * colors.length) | 0],
      vy: (Math.random() * 1.4 + 0.8) * dpr,
      vx: (Math.random() - 0.5) * 1.2 * dpr,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.18,
      shape: Math.random() > 0.5 ? "rect" : "circle",
      sway: Math.random() * 2,
    }));
    let t = 0;
    const draw = () => {
      t += 1;
      ctx.clearRect(0, 0, W, H);
      pieces.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx + Math.sin((t + p.sway * 30) / 40) * 0.5 * dpr;
        p.rot += p.vr;
        const fade = Math.min(1, Math.max(0, 1 - (p.y - H * 0.7) / (H * 0.3)));
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        if (p.shape === "rect") ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
        else { ctx.beginPath(); ctx.arc(0, 0, p.r / 2, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      });
      if (t < 320) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [run]);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

/* ---- Avatar ---- */
function Avatar({ initials, size = 40, className = "" }) {
  return (
    <div
      className={`rounded-full grid place-items-center font-bold text-white shrink-0 ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.38, background: "linear-gradient(135deg,#0B3D5C,#2EA6A6)" }}
    >
      {initials}
    </div>
  );
}

export { Icon, Button, Tag, Card, ProgressBar, ProgressRing, CourseCover, PhotoCover, coverGradient, StatTile, MODULE_META, Confetti, Avatar, TweakCtx, PageHead, SearchInput, FilterChip };

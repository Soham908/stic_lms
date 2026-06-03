/* ============================================================
   SeaScholar LMS — Cruise Packages (browse + detail)
   ============================================================ */
import React, { useState } from 'react';
import { Icon, Button, Tag, Card, PhotoCover, PageHead, SearchInput, FilterChip } from './ui';
import { CRUISE_PACKAGES, TRIP_TYPES } from './data';

function fmtPrice(n) { return "$" + n.toLocaleString(); }

/* ---- small select ---- */
function Select({ value, onChange, options, icon }) {
  return (
    <div className="relative">
      {icon && <Icon name={icon} size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />}
      <select value={value} onChange={onChange}
        className={`appearance-none h-10 ${icon ? "pl-9" : "pl-3.5"} pr-9 rounded-xl border border-line bg-white text-[13.5px] font-semibold text-ink focus:outline-none focus:border-teal focus:ring-4 focus:ring-teal/10 transition-all cursor-pointer`}>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <Icon name="ChevronDown" size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
    </div>
  );
}

function PackageCard({ pkg, onClick }) {
  return (
    <Card hover className="overflow-hidden cursor-pointer flex flex-col h-full" onClick={onClick}>
      <div className="relative">
        <PhotoCover imgKey={pkg.img} hue={pkg.hue} className="h-44" overlay="bottom" icon="Ship" />
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
          {pkg.preferred
            ? <Tag tone="gold" icon="BadgeCheck" className="!bg-gold !text-[#3a2a12] shadow-soft">Preferred Partner</Tag>
            : <span />}
          <Tag tone="success" icon="Percent" className="!bg-white/92 backdrop-blur !text-[#2c7d57]">{pkg.commission}% comm.</Tag>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="text-white/85 text-[11.5px] font-bold uppercase tracking-[0.14em]" style={{ textShadow: "0 1px 8px rgba(0,0,0,.5)" }}>{pkg.line}</div>
          <div className="text-white font-bold text-[18px] leading-tight tracking-tight" style={{ textShadow: "0 1px 12px rgba(0,0,0,.5)" }}>{pkg.destination}</div>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-4 text-[12.5px] text-muted font-medium mb-3">
          <span className="flex items-center gap-1.5"><Icon name="CalendarDays" size={14} stroke={2} />{pkg.duration}</span>
          <span className="flex items-center gap-1.5"><Icon name="Tag" size={14} stroke={2} />{pkg.type}</span>
          <span className="flex items-center gap-1 ml-auto text-[#b07d2c]"><Icon name="Star" size={14} className="fill-current" />{pkg.rating}</span>
        </div>
        <p className="text-[13px] text-ink/70 leading-relaxed line-clamp-2 flex-1">{pkg.blurb}</p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {pkg.cabins.slice(0, 3).map((c) => <span key={c} className="text-[11px] font-semibold text-muted bg-ink/[0.05] rounded-md px-2 py-1">{c}</span>)}
        </div>
        <div className="flex items-end justify-between mt-4 pt-4 border-t border-line">
          <div>
            <div className="text-[11px] text-muted font-medium">From</div>
            <div className="text-[19px] font-bold text-ink tabular-nums leading-none">{fmtPrice(pkg.priceFrom)}<span className="text-[12px] text-muted font-medium"> pp</span></div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-teal">Talking points <Icon name="ArrowRight" size={15} stroke={2.4} /></span>
        </div>
      </div>
    </Card>
  );
}

function CruisePackages({ nav }) {
  const [type, setType] = useState("All");
  const [region, setRegion] = useState("All destinations");
  const [line, setLine] = useState("All lines");
  const [budget, setBudget] = useState("Any budget");
  const [q, setQ] = useState("");

  const regions = ["All destinations", ...Array.from(new Set(CRUISE_PACKAGES.map((p) => p.region)))];
  const lines = ["All lines", ...Array.from(new Set(CRUISE_PACKAGES.map((p) => p.line)))];
  const budgets = ["Any budget", "Under $1,500", "$1,500–$3,000", "$3,000+"];
  const budgetTest = (p) => budget === "Any budget" || (budget === "Under $1,500" && p.priceFrom < 1500) || (budget === "$1,500–$3,000" && p.priceFrom >= 1500 && p.priceFrom <= 3000) || (budget === "$3,000+" && p.priceFrom > 3000);

  const match = (p) =>
    (type === "All" || p.type === type) &&
    (region === "All destinations" || p.region === region) &&
    (line === "All lines" || p.line === line) &&
    budgetTest(p) &&
    (!q || `${p.line} ${p.destination} ${p.blurb}`.toLowerCase().includes(q.toLowerCase()));

  const preferred = CRUISE_PACKAGES.filter((p) => p.preferred && match(p));
  const all = CRUISE_PACKAGES.filter(match);

  return (
    <div className="max-w-[1200px] mx-auto px-8 py-9 page-pad">
      <PageHead
        eyebrow={<React.Fragment><Icon name="Ship" size={15} /> Inventory</React.Fragment>}
        title="Cruise Packages"
        subtitle="Browse the lines we represent, with commission, cabin tiers and ready-to-use talking points for every sailing."
        className="mb-7 anim-rise"
      />

      {/* filters */}
      <div className="anim-rise" style={{ animationDelay: "60ms" }}>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-[12px] font-bold text-muted uppercase tracking-wider mr-1">Trip type</span>
          <FilterChip active={type === "All"} onClick={() => setType("All")} icon="LayoutGrid">All</FilterChip>
          {TRIP_TYPES.map((t) => <FilterChip key={t} active={type === t} onClick={() => setType(t)} icon={{ Family: "Users", Luxury: "Crown", Adventure: "Compass", River: "Waves" }[t]}>{t}</FilterChip>)}
        </div>
        <div className="flex flex-wrap items-center gap-2.5 mb-7">
          <SearchInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search packages…" className="w-60" />
          <Select value={region} onChange={(e) => setRegion(e.target.value)} options={regions} icon="MapPin" />
          <Select value={line} onChange={(e) => setLine(e.target.value)} options={lines} icon="Anchor" />
          <Select value={budget} onChange={(e) => setBudget(e.target.value)} options={budgets} icon="Wallet" />
          <div className="ml-auto text-[13px] text-muted font-medium">{all.length} package{all.length !== 1 ? "s" : ""}</div>
        </div>
      </div>

      {/* preferred partners */}
      {preferred.length > 0 && (
        <div className="mb-10 anim-rise" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gold/15 text-[#b07d2c] grid place-items-center"><Icon name="Sparkles" size={17} /></div>
            <div>
              <h2 className="text-[17px] font-bold text-ink tracking-tight leading-none">Preferred Partners</h2>
              <p className="text-[12.5px] text-muted mt-1">Featured lines — higher commission and priority support. Lead with these.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {preferred.map((p, i) => (
              <div key={p.id} className="anim-rise" style={{ animationDelay: `${i * 60}ms` }}>
                <PackageCard pkg={p} onClick={() => nav.openPackage(p.id)} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* all packages */}
      <h2 className="text-[17px] font-bold text-ink tracking-tight mb-4">{type === "All" ? "All packages" : `${type} packages`}</h2>
      {all.length === 0 ? (
        <Card className="p-16 text-center">
          <div className="w-14 h-14 rounded-2xl bg-ink/5 text-muted grid place-items-center mx-auto mb-4"><Icon name="SearchX" size={26} /></div>
          <div className="font-bold text-ink text-[16px]">No packages match those filters</div>
          <Button variant="outline" size="sm" className="mt-5" icon="RotateCcw" onClick={() => { setType("All"); setRegion("All destinations"); setLine("All lines"); setBudget("Any budget"); setQ(""); }}>Reset filters</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {all.map((p, i) => (
            <div key={p.id} className="anim-rise" style={{ animationDelay: `${i * 50}ms` }}>
              <PackageCard pkg={p} onClick={() => nav.openPackage(p.id)} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- PACKAGE DETAIL ---------- */
function PackageDetail({ pkg, nav }) {
  if (!pkg) return null;
  return (
    <div className="max-w-[1080px] mx-auto px-8 py-8 page-pad">
      <button onClick={nav.backToPackages} className="inline-flex items-center gap-2 text-[14px] font-semibold text-muted hover:text-ink mb-6 transition-colors">
        <Icon name="ArrowLeft" size={17} /> Back to packages
      </button>

      {/* hero */}
      <Card className="overflow-hidden mb-7 anim-rise">
        <div className="relative h-[300px]">
          <PhotoCover imgKey={pkg.img} hue={pkg.hue} className="absolute inset-0" overlay="bottom" />
          <div className="absolute top-5 left-5 right-5 flex items-start justify-between">
            {pkg.preferred && <Tag tone="gold" icon="BadgeCheck" className="!bg-gold !text-[#3a2a12] shadow-soft">Preferred Partner</Tag>}
            <Tag tone="success" icon="Percent" className="!bg-white/92 backdrop-blur !text-[#2c7d57] ml-auto">{pkg.commission}% commission</Tag>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-7">
            <div className="text-white/85 text-[13px] font-bold uppercase tracking-[0.16em] mb-1" style={{ textShadow: "0 1px 8px rgba(0,0,0,.5)" }}>{pkg.line} · {pkg.ship}</div>
            <h1 className="text-white text-[34px] font-bold tracking-tight leading-none" style={{ textShadow: "0 2px 16px rgba(0,0,0,.5)" }}>{pkg.destination}</h1>
            <div className="flex items-center gap-5 mt-3 text-white/90 text-[13.5px] font-medium">
              <span className="flex items-center gap-1.5"><Icon name="CalendarDays" size={15} />{pkg.duration}</span>
              <span className="flex items-center gap-1.5"><Icon name="Tag" size={15} />{pkg.type}</span>
              <span className="flex items-center gap-1.5"><Icon name="Star" size={15} className="fill-current text-gold" />{pkg.rating}</span>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* left */}
        <div className="lg:col-span-2 space-y-7 anim-rise" style={{ animationDelay: "80ms" }}>
          <div>
            <h2 className="text-[18px] font-bold text-ink tracking-tight mb-2">About this sailing</h2>
            <p className="text-[15px] text-ink/75 leading-relaxed">{pkg.blurb}</p>
          </div>

          {/* itinerary */}
          <div>
            <h3 className="text-[15px] font-bold text-ink mb-3 flex items-center gap-2"><Icon name="Route" size={17} className="text-teal" /> Itinerary</h3>
            <div className="flex flex-wrap items-center gap-1.5">
              {pkg.ports.map((p, i) => (
                <React.Fragment key={p}>
                  <span className="inline-flex items-center gap-1.5 bg-white border border-line rounded-lg px-3 py-1.5 text-[13px] font-semibold text-ink">
                    {i === 0 && <Icon name="MapPin" size={13} className="text-teal" />}{p}
                  </span>
                  {i < pkg.ports.length - 1 && <Icon name="ChevronRight" size={15} className="text-ink/25" />}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* cabins */}
          <div>
            <h3 className="text-[15px] font-bold text-ink mb-3 flex items-center gap-2"><Icon name="BedDouble" size={17} className="text-teal" /> Cabin tiers available</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {pkg.cabins.map((c) => (
                <div key={c} className="rounded-xl border border-line bg-white px-3 py-3 text-center">
                  <div className="text-[13px] font-semibold text-ink leading-tight">{c}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ideal customer */}
          <div className="rounded-2xl border border-teal/20 bg-teal/[0.05] p-5 flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-teal/15 text-teal grid place-items-center shrink-0"><Icon name="UserCheck" size={20} /></div>
            <div>
              <div className="text-[11px] font-bold text-[#1d7878] uppercase tracking-wider mb-1">Ideal customer</div>
              <p className="text-[14.5px] text-ink/80 leading-relaxed">{pkg.ideal}</p>
            </div>
          </div>
        </div>

        {/* right — talking points + actions */}
        <div className="anim-rise" style={{ animationDelay: "140ms" }}>
          <div className="sticky top-6 space-y-5">
            <Card className="p-6">
              <div className="flex items-end justify-between mb-1">
                <div>
                  <div className="text-[12px] text-muted font-medium">Price range pp</div>
                  <div className="text-[26px] font-bold text-ink tabular-nums leading-none mt-0.5">{fmtPrice(pkg.priceFrom)}</div>
                </div>
                <div className="text-right">
                  <div className="text-[12px] text-muted font-medium">up to</div>
                  <div className="text-[16px] font-bold text-muted tabular-nums">{fmtPrice(pkg.priceTo)}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3 mb-5 rounded-xl bg-success/[0.08] px-3.5 py-2.5">
                <Icon name="Percent" size={16} className="text-success" />
                <span className="text-[13px] font-semibold text-[#2c7d57]">{pkg.commission}% commission on the cruise fare</span>
              </div>
              <Button variant="primary" size="lg" icon="FilePlus2" className="w-full mb-2.5">Add to client proposal</Button>
              <Button variant="outline" size="md" icon="Share2" className="w-full">Share with client</Button>
            </Card>

            <Card className="p-6">
              <h3 className="text-[15px] font-bold text-ink mb-1 flex items-center gap-2"><Icon name="MessageSquareQuote" size={17} className="text-teal" /> Mid-call talking points</h3>
              <p className="text-[12.5px] text-muted mb-4">Lead with these on the phone.</p>
              <ul className="space-y-3.5">
                {pkg.points.map((pt, i) => (
                  <li key={i} className="flex gap-3 text-[13.5px] text-ink/80 leading-relaxed">
                    <div className="w-5 h-5 rounded-md bg-teal/12 text-teal grid place-items-center shrink-0 mt-0.5 font-bold text-[11px]">{i + 1}</div>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export { CruisePackages, PackageDetail };

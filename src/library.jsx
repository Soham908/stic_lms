/* ============================================================
   SeaScholar LMS — Resource Library (reference material)
   ============================================================ */
import React, { useState } from 'react';
import { Icon, Tag, Card, PhotoCover, PageHead, SearchInput, FilterChip } from './ui';
import { RESOURCES, RESOURCE_CATEGORIES } from './data';

const RES_TONE = { PDF: "navy", Guide: "teal", Script: "gold", Glossary: "success" };

function ResourceCard({ r }) {
  return (
    <Card hover className="overflow-hidden cursor-pointer flex flex-col h-full group">
      <div className="relative h-28">
        <PhotoCover imgKey={r.img} hue={196} className="absolute inset-0" overlay="even" compact />
        <div className="absolute inset-0 flex items-center justify-between px-5">
          <div className="w-12 h-12 rounded-xl bg-white/95 backdrop-blur grid place-items-center text-navy shadow-soft"><Icon name={r.icon} size={24} stroke={1.9} /></div>
          {r.featured && <Tag tone="gold" icon="Star" className="!bg-white/92 backdrop-blur !text-[#9a6a1f]">Popular</Tag>}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <Tag tone={RES_TONE[r.type] || "neutral"}>{r.category}</Tag>
        </div>
        <h3 className="font-bold text-ink text-[15.5px] leading-snug tracking-tight">{r.title}</h3>
        <p className="text-[13px] text-ink/70 leading-relaxed mt-1.5 line-clamp-2 flex-1">{r.desc}</p>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-line">
          <span className="text-[12px] text-muted font-medium flex items-center gap-1.5"><Icon name="Paperclip" size={13} />{r.meta}</span>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-teal group-hover:gap-2.5 transition-all">
            {r.type === "PDF" ? "Download" : "Open"} <Icon name={r.type === "PDF" ? "Download" : "ArrowRight"} size={15} stroke={2.3} />
          </span>
        </div>
      </div>
    </Card>
  );
}

function ResourceLibrary({ nav }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");

  const filtered = RESOURCES.filter((r) =>
    (cat === "All" || r.category === cat) &&
    (!q || `${r.title} ${r.desc} ${r.category}`.toLowerCase().includes(q.toLowerCase()))
  );
  const counts = RESOURCE_CATEGORIES.reduce((m, c) => { m[c] = c === "All" ? RESOURCES.length : RESOURCES.filter((r) => r.category === c).length; return m; }, {});

  return (
    <div className="max-w-[1200px] mx-auto px-8 py-9 page-pad">
      <PageHead
        eyebrow={<React.Fragment><Icon name="BookMarked" size={15} /> Reference</React.Fragment>}
        title="Resource Library"
        subtitle="Quick-reference material for the desk and the call — cheat sheets, cabin guides, objection scripts, a glossary and client-ready brochures."
        className="mb-7 anim-rise"
      />

      {/* search hero */}
      <div className="anim-rise" style={{ animationDelay: "60ms" }}>
        <div className="relative mb-5">
          <Icon name="Search" size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the library — try “objection”, “Rhine”, or “cabin”…"
            className="w-full h-14 pl-14 pr-4 rounded-2xl border border-line bg-white text-[15px] text-ink placeholder:text-muted/70 shadow-soft focus:outline-none focus:border-teal focus:ring-4 focus:ring-teal/10 transition-all" />
        </div>
        <div className="flex items-center gap-2 flex-wrap mb-8">
          {RESOURCE_CATEGORIES.map((c) => (
            <FilterChip key={c} active={cat === c} onClick={() => setCat(c)}>
              {c} <span className={`ml-1 text-[11px] ${cat === c ? "text-white/70" : "text-muted/70"}`}>{counts[c]}</span>
            </FilterChip>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card className="p-16 text-center anim-rise">
          <div className="w-14 h-14 rounded-2xl bg-ink/5 text-muted grid place-items-center mx-auto mb-4"><Icon name="SearchX" size={26} /></div>
          <div className="font-bold text-ink text-[16px]">Nothing found</div>
          <p className="text-muted text-[14px] mt-1">Try a different term or category.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((r, i) => (
            <div key={r.id} className="anim-rise" style={{ animationDelay: `${i * 45}ms` }}>
              <ResourceCard r={r} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export { ResourceLibrary };

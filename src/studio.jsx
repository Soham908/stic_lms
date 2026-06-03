/* ============================================================
   SeaScholar LMS — CREATIVE STUDIO (white-label generator, admin)
   Pick a creative → select agents in bulk → generate personalized,
   co-branded creatives ready to distribute.
   ============================================================ */
import React, { useState, useMemo } from 'react';
import { Icon, Button, Tag, Card, PhotoCover, PageHead, Avatar } from './ui';
import { STUDIO_TEMPLATES, ADMIN_AGENTS } from './data';

/* ---- deterministic faux-QR ---- */
function FauxQR({ seed = "azure", size = 92, fg = "#0B3D5C" }) {
  const cells = 11;
  const grid = useMemo(() => {
    let h = 0; for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
    const rng = () => { h = (h * 1103515245 + 12345) & 0x7fffffff; return h / 0x7fffffff; };
    const g = []; for (let r = 0; r < cells; r++) { const row = []; for (let c = 0; c < cells; c++) row.push(rng() > 0.5); g.push(row); } return g;
  }, [seed]);
  const s = size / cells;
  const finder = (gx, gy) => (
    <g key={`f${gx}${gy}`}>
      <rect x={gx * s} y={gy * s} width={s * 3} height={s * 3} fill={fg} rx={s * 0.5} />
      <rect x={(gx + 0.6) * s} y={(gy + 0.6) * s} width={s * 1.8} height={s * 1.8} fill="#fff" rx={s * 0.3} />
      <rect x={(gx + 1) * s} y={(gy + 1) * s} width={s} height={s} fill={fg} rx={s * 0.2} />
    </g>
  );
  const isFinder = (r, c) => (r < 3 && c < 3) || (r < 3 && c > cells - 4) || (r > cells - 4 && c < 3);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="rounded-lg">
      <rect width={size} height={size} fill="#fff" />
      {grid.map((row, r) => row.map((on, c) => (on && !isFinder(r, c) ? <rect key={`${r}-${c}`} x={c * s} y={r * s} width={s} height={s} fill={fg} rx={s * 0.18} /> : null)))}
      {finder(0, 0)}{finder(cells - 3, 0)}{finder(0, cells - 3)}
    </svg>
  );
}

/* ---- personalized creative ---- */
function CreativePreview({ template, agent, compact = false }) {
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-lift bg-white" style={{ width: "100%" }}>
      <div className="relative" style={{ aspectRatio: compact ? "4 / 3" : "3 / 2" }}>
        <PhotoCover imgKey={template.img} hue={template.hue} className="absolute inset-0" icon="Ship" overlay="none" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,.6) 0%, rgba(0,0,0,.05) 45%, rgba(0,0,0,.25) 100%)" }} />
        <div className="absolute top-0 left-0 right-0 p-4 flex items-start justify-between">
          <Tag tone="gold" className="!bg-white/90 backdrop-blur !text-[#9a6a1f]">{template.tag}</Tag>
          <div className="text-white/90 text-[11px] font-bold uppercase tracking-[0.16em]" style={{ textShadow: "0 1px 6px rgba(0,0,0,.5)" }}>{template.line}</div>
        </div>
        <div className="absolute left-0 right-0 px-5" style={{ bottom: compact ? 16 : 26 }}>
          <div className="text-white font-bold tracking-tight leading-tight" style={{ fontSize: compact ? 21 : 30, textShadow: "0 2px 16px rgba(0,0,0,.5)" }}>{template.title}</div>
          <div className="text-white/90 font-semibold mt-1" style={{ fontSize: compact ? 13.5 : 17, textShadow: "0 1px 10px rgba(0,0,0,.5)" }}>{template.price} · per person</div>
        </div>
      </div>
      {/* agent banner strip */}
      <div className="flex items-center gap-3.5 px-4 py-3.5 bg-white border-t-[3px]" style={{ borderColor: "#E0A458" }}>
        <Avatar initials={agent.initials} size={compact ? 38 : 44} />
        <div className="min-w-0 flex-1">
          <div className="font-bold text-ink leading-tight truncate" style={{ fontSize: compact ? 13.5 : 15.5 }}>{agent.name}</div>
          <div className="text-teal font-semibold truncate" style={{ fontSize: compact ? 11.5 : 12.5 }}>{agent.designation}</div>
          <div className="flex items-center gap-3 text-muted mt-0.5" style={{ fontSize: compact ? 10.5 : 11.5 }}>
            <span className="flex items-center gap-1 truncate"><Icon name="Phone" size={11} />{agent.phone}</span>
            {!compact && <span className="flex items-center gap-1 truncate"><Icon name="Mail" size={11} />{agent.email}</span>}
          </div>
        </div>
        <div className="shrink-0"><FauxQR seed={agent.email + template.id} size={compact ? 48 : 58} /></div>
      </div>
    </div>
  );
}

/* build studio-agent objects from admin data */
function toStudioAgent(a, idx) {
  return {
    name: a.name,
    initials: a.name.split(" ").map((n) => n[0]).slice(0, 2).join(""),
    designation: ["Senior Cruise Specialist", "Cruise Consultant", "Travel Advisor", "Cruise Specialist"][idx % 4],
    phone: "+91 " + (98000 + (a.name.length * 137) % 1999) + " " + (10000 + (idx * 7919) % 89999),
    email: a.email,
  };
}

function CreativeStudio() {
  const [tplId, setTplId] = useState(STUDIO_TEMPLATES[0].id);
  const baseAgents = useMemo(() => ADMIN_AGENTS.map(toStudioAgent), []);
  const [extraAgents, setExtraAgents] = useState([]);
  const agents = [...baseAgents, ...extraAgents];
  const [selected, setSelected] = useState(() => baseAgents.slice(0, 3).map((a) => a.email));
  const [adding, setAdding] = useState(false);
  const [newA, setNewA] = useState({ name: "", email: "", phone: "" });
  const [generated, setGenerated] = useState(false);
  const [working, setWorking] = useState(false);

  const template = STUDIO_TEMPLATES.find((t) => t.id === tplId);
  const previewAgent = agents.find((a) => a.email === selected[0]) || agents[0];
  const selectedAgents = agents.filter((a) => selected.includes(a.email));

  const toggle = (email) => { setSelected((s) => s.includes(email) ? s.filter((e) => e !== email) : [...s, email]); setGenerated(false); };
  const allSel = selected.length === agents.length;
  const toggleAll = () => { setSelected(allSel ? [] : agents.map((a) => a.email)); setGenerated(false); };

  const addAgent = () => {
    if (!newA.name.trim()) return;
    const a = { name: newA.name.trim(), email: newA.email.trim() || newA.name.trim().toLowerCase().replace(/\s+/g, ".") + "@azurevoyages.com", phone: newA.phone.trim() || "+91 98100 00000", designation: "Cruise Consultant", initials: newA.name.trim().split(" ").map((n) => n[0]).slice(0, 2).join("") };
    setExtraAgents((x) => [...x, a]);
    setSelected((s) => [...s, a.email]);
    setNewA({ name: "", email: "", phone: "" }); setAdding(false); setGenerated(false);
  };

  const generate = () => { if (!selected.length) return; setWorking(true); setGenerated(false); setTimeout(() => { setWorking(false); setGenerated(true); }, 1300); };
  const input = "w-full h-10 px-3 rounded-lg border border-line bg-white text-[13.5px] text-ink placeholder:text-muted/70 focus:outline-none focus:border-teal focus:ring-4 focus:ring-teal/10 transition-all";

  return (
    <div className="max-w-[1280px] mx-auto px-8 py-9 page-pad">
      <PageHead
        eyebrow={<React.Fragment><Icon name="Sparkles" size={15} className="text-[#b07d2c]" /> <span className="text-[#b07d2c]">Premium add-on · Admin only</span></React.Fragment>}
        title="Creative Studio"
        subtitle="You control the brand. Pick an approved campaign, choose your agents, and generate co-branded creatives — agents receive them ready to share, they never self-generate."
        className="mb-7 anim-rise"
      />

      <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-7 anim-rise" style={{ animationDelay: "60ms" }}>
        {/* LEFT — controls */}
        <div className="space-y-5">
          {/* 1 campaign */}
          <Card className="p-5">
            <h3 className="font-bold text-ink text-[15px] mb-3 flex items-center gap-2"><Icon name="Image" size={17} className="text-teal" /> 1 · Choose a campaign</h3>
            <div className="rounded-xl border-2 border-dashed border-line bg-mist/50 px-4 py-3 flex items-center gap-3 mb-3 hover:border-teal/40 transition-colors cursor-pointer">
              <div className="w-9 h-9 rounded-lg bg-teal/12 text-teal grid place-items-center shrink-0"><Icon name="Upload" size={17} /></div>
              <div className="min-w-0"><div className="text-[13px] font-semibold text-ink">Upload an approved creative</div><div className="text-[11.5px] text-muted">or pick a template below</div></div>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {STUDIO_TEMPLATES.map((t) => (
                <button key={t.id} onClick={() => { setTplId(t.id); setGenerated(false); }} className={`relative rounded-xl overflow-hidden border-2 transition-all ${tplId === t.id ? "border-teal shadow-soft -translate-y-0.5" : "border-transparent hover:border-line"}`}>
                  <PhotoCover imgKey={t.img} hue={t.hue} className="h-16" compact overlay="even" />
                  {tplId === t.id && <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-teal grid place-items-center"><Icon name="Check" size={13} className="text-white" stroke={3} /></div>}
                </button>
              ))}
            </div>
          </Card>

          {/* 2 agents */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-ink text-[15px] flex items-center gap-2"><Icon name="Users" size={17} className="text-teal" /> 2 · Select agents</h3>
              <button onClick={toggleAll} className="text-[12.5px] font-bold text-teal hover:underline">{allSel ? "Clear all" : "Select all"}</button>
            </div>
            <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1 -mr-1">
              {agents.map((a) => {
                const on = selected.includes(a.email);
                return (
                  <button key={a.email} onClick={() => toggle(a.email)} className={`w-full flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all ${on ? "border-teal bg-teal/[0.06]" : "border-line bg-white hover:border-navy/20"}`}>
                    <div className={`w-5 h-5 rounded-md grid place-items-center shrink-0 transition-all ${on ? "bg-teal text-white" : "border-2 border-ink/15"}`}>{on && <Icon name="Check" size={13} stroke={3} />}</div>
                    <Avatar initials={a.initials} size={32} />
                    <div className="min-w-0 flex-1"><div className="text-[13.5px] font-semibold text-ink truncate">{a.name}</div><div className="text-[11.5px] text-muted truncate">{a.designation}</div></div>
                  </button>
                );
              })}
            </div>
            {/* add new agent */}
            {adding ? (
              <div className="mt-3 rounded-xl border border-teal/30 bg-teal/[0.04] p-3.5 space-y-2.5">
                <div className="text-[12.5px] font-bold text-ink flex items-center gap-1.5"><Icon name="UserPlus" size={15} className="text-teal" /> New agent</div>
                <input className={input} placeholder="Full name" value={newA.name} onChange={(e) => setNewA({ ...newA, name: e.target.value })} />
                <div className="grid grid-cols-2 gap-2.5">
                  <input className={input} placeholder="Email" value={newA.email} onChange={(e) => setNewA({ ...newA, email: e.target.value })} />
                  <input className={input} placeholder="Phone" value={newA.phone} onChange={(e) => setNewA({ ...newA, phone: e.target.value })} />
                </div>
                <div className="flex gap-2">
                  <Button variant="teal" size="sm" icon="Check" className="flex-1" onClick={addAgent}>Add agent</Button>
                  <Button variant="ghost" size="sm" onClick={() => setAdding(false)}>Cancel</Button>
                </div>
              </div>
            ) : (
              <button onClick={() => setAdding(true)} className="mt-3 w-full flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line hover:border-teal/50 hover:bg-teal/[0.03] py-2.5 text-[13.5px] font-semibold text-muted hover:text-teal transition-all">
                <Icon name="UserPlus" size={16} /> Add a new agent
              </button>
            )}
            <Button variant="primary" size="lg" icon={working ? "Loader" : "Sparkles"} className={`w-full mt-4 ${working ? "[&_svg]:animate-spin" : ""} ${!selected.length ? "opacity-40 pointer-events-none" : ""}`} onClick={generate}>
              {working ? "Generating…" : `Generate ${selected.length} creative${selected.length !== 1 ? "s" : ""}`}
            </Button>
          </Card>
        </div>

        {/* RIGHT — preview + results */}
        <div>
          <Card className="p-7 bg-gradient-to-br from-mist to-white">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-muted"><span className="w-2 h-2 rounded-full bg-success animate-pulse" /> Live preview</div>
              <Tag tone="navy" icon="ShieldCheck">Brand-approved</Tag>
            </div>
            <div className="max-w-[440px] mx-auto">
              {previewAgent && <CreativePreview template={template} agent={previewAgent} />}
            </div>
            <p className="text-center text-[12.5px] text-muted mt-5">Branded banner & QR applied automatically · 1080×1350 export-ready</p>
          </Card>

          {/* results grid */}
          <div className={`mt-7 transition-all duration-500 ${generated ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none h-0 overflow-hidden"}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-ink text-[16px] flex items-center gap-2"><Icon name="CircleCheckBig" size={18} className="text-success" /> {selectedAgents.length} personalized creatives</h3>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" icon="MessageCircle" className="!text-[#1a8a4a]">Send via WhatsApp</Button>
                <Button variant="ghost" size="sm" icon="Mail">Send via Email</Button>
                <Button variant="outline" size="sm" icon="Download">Export all</Button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {selectedAgents.map((a, i) => (
                <div key={a.email} className="anim-rise" style={{ animationDelay: `${i * 60}ms` }}>
                  <CreativePreview template={template} agent={a} compact />
                  <div className="flex items-center gap-2 mt-2.5">
                    <button className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-lg bg-[#25D366]/12 text-[#1a8a4a] text-[12.5px] font-bold hover:bg-[#25D366]/20 transition-colors"><Icon name="MessageCircle" size={15} /> WhatsApp</button>
                    <button className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-lg bg-navy/8 text-navy text-[12.5px] font-bold hover:bg-navy/12 transition-colors"><Icon name="Mail" size={15} /> Email</button>
                    <button className="w-9 h-9 rounded-lg border border-line bg-white grid place-items-center text-muted hover:text-teal hover:border-teal/40 transition-colors shrink-0"><Icon name="Download" size={15} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { CreativeStudio, CreativePreview, FauxQR };

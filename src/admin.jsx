/* ============================================================
   SeaScholar LMS — ADMIN screens
   Manage Courses · Add Course (module builder) · Agents · Analytics
   ============================================================ */
import React, { useState, useEffect } from 'react';
import { Icon, Button, Tag, Card, PhotoCover, ProgressBar, StatTile, SearchInput, PageHead, MODULE_META, Avatar } from './ui';
import { AGENT, COURSES, ADMIN_AGENTS, ADMIN_STATS, ENROLLMENT_TREND, COURSE_COMPLETION } from './data';

/* ---------- MANAGE COURSES ---------- */
function ManageCourses({ nav, courseState }) {
  return (
    <div className="max-w-[1200px] mx-auto px-8 py-9 page-pad">
      <PageHead
        eyebrow={<React.Fragment><Icon name="LibraryBig" size={15} /> Admin console</React.Fragment>}
        title="Manage Courses"
        subtitle={`Oversee the curriculum and build new training for ${AGENT.agency}.`}
        right={<Button variant="primary" icon="Plus" onClick={() => nav.go("manage-add")}>Add course</Button>}
        className="mb-7 anim-rise"
      />

      <Card className="overflow-hidden anim-rise" style={{ animationDelay: "60ms" }}>
        <div className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-6 py-3.5 border-b border-line bg-mist/50 text-[12px] font-bold text-muted uppercase tracking-wider">
          <div>Course</div><div className="w-24 text-center">Level</div><div className="w-20 text-center">Modules</div><div className="w-28 text-center">Avg. completion</div><div className="w-24 text-right">Status</div>
        </div>
        {COURSES.map((c, i) => {
          const comp = COURSE_COMPLETION.find((x) => c.title.includes(x.name.split(" ")[0])) || { pct: 70 };
          return (
            <div key={c.id} className={`grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-6 py-4 items-center hover:bg-mist/40 transition-colors ${i < COURSES.length - 1 ? "border-b border-line" : ""}`}>
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0"><PhotoCover imgKey={c.img} hue={c.hue} className="w-full h-full" compact overlay="none" /></div>
                <div className="min-w-0">
                  <div className="font-semibold text-ink text-[14.5px] truncate">{c.title}</div>
                  <div className="text-[12.5px] text-muted truncate">{c.subtitle}</div>
                </div>
              </div>
              <div className="w-24 text-center"><Tag tone={c.level === "Beginner" ? "teal" : "navy"}>{c.level}</Tag></div>
              <div className="w-20 text-center text-[14px] font-semibold text-ink tabular-nums">{c.moduleCount}</div>
              <div className="w-28 flex items-center gap-2"><ProgressBar value={comp.pct} tone="success" height={6} /><span className="text-[12.5px] font-semibold text-ink tabular-nums w-8">{comp.pct}%</span></div>
              <div className="w-24 flex items-center justify-end gap-2">
                <Tag tone="success">Live</Tag>
                <button onClick={() => nav.editCourse(c.id)} className="w-8 h-8 rounded-lg grid place-items-center text-muted hover:text-navy hover:bg-navy/8 transition-colors"><Icon name="Pencil" size={15} /></button>
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
}

/* ---------- AGENTS ---------- */
function AgentsScreen() {
  const [q, setQ] = useState("");
  const rows = ADMIN_AGENTS.filter((a) => a.name.toLowerCase().includes(q.toLowerCase()) || a.email.toLowerCase().includes(q.toLowerCase()));
  const statusTone = { "On track": "teal", "Completed": "success", "Behind": "warn" };
  return (
    <div className="max-w-[1200px] mx-auto px-8 py-9 page-pad">
      <PageHead
        eyebrow={<React.Fragment><Icon name="Users" size={15} /> Admin console</React.Fragment>}
        title="Agents"
        subtitle="Track training progress and performance across your consultant team."
        className="mb-7 anim-rise"
      />

      <div className="flex items-center gap-3 mb-4 anim-rise" style={{ animationDelay: "60ms" }}>
        <SearchInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search agents…" className="flex-1 max-w-sm" />
        <button className="inline-flex items-center gap-2 h-11 px-4 rounded-xl border border-line bg-white text-[13.5px] font-semibold text-muted hover:text-ink"><Icon name="ListFilter" size={16} /> Filter</button>
        <button className="inline-flex items-center gap-2 h-11 px-4 rounded-xl border border-line bg-white text-[13.5px] font-semibold text-muted hover:text-ink"><Icon name="ArrowUpDown" size={16} /> Sort</button>
        <div className="ml-auto text-[13px] text-muted font-medium">{rows.length} of {ADMIN_AGENTS.length} agents</div>
      </div>

      <Card className="overflow-hidden anim-rise" style={{ animationDelay: "100ms" }}>
        <div className="grid grid-cols-[1.6fr_1fr_1.2fr_0.8fr_1fr] gap-4 px-6 py-3.5 border-b border-line bg-mist/50 text-[12px] font-bold text-muted uppercase tracking-wider">
          <div>Agent</div><div className="text-center">Assigned</div><div>Progress</div><div className="text-center">Avg. score</div><div className="text-right">Last active</div>
        </div>
        {rows.map((a, i) => (
          <div key={a.email} className={`grid grid-cols-[1.6fr_1fr_1.2fr_0.8fr_1fr] gap-4 px-6 py-3.5 items-center hover:bg-mist/40 transition-colors ${i < rows.length - 1 ? "border-b border-line" : ""}`}>
            <div className="flex items-center gap-3 min-w-0">
              <Avatar initials={a.name.split(" ").map((n) => n[0]).join("")} size={36} />
              <div className="min-w-0">
                <div className="font-semibold text-ink text-[14px] truncate">{a.name}</div>
                <div className="text-[12px] text-muted truncate">{a.email}</div>
              </div>
            </div>
            <div className="text-center text-[14px] font-semibold text-ink tabular-nums">{a.assigned}</div>
            <div className="flex items-center gap-2.5">
              <ProgressBar value={a.progress} tone={a.progress === 100 ? "success" : "teal"} height={6} />
              <span className="text-[12.5px] font-semibold text-ink tabular-nums w-9">{a.progress}%</span>
            </div>
            <div className="text-center">{a.score > 0 ? <span className="text-[14px] font-semibold text-ink tabular-nums">{a.score}%</span> : <span className="text-muted text-[13px]">—</span>}</div>
            <div className="flex items-center justify-end gap-2"><Tag tone={statusTone[a.status]}>{a.status}</Tag></div>
          </div>
        ))}
      </Card>
    </div>
  );
}

/* ---------- ANALYTICS ---------- */
function AnalyticsScreen() {
  return (
    <div className="max-w-[1200px] mx-auto px-8 py-9 page-pad">
      <PageHead
        eyebrow={<React.Fragment><Icon name="ChartColumn" size={15} /> Admin console</React.Fragment>}
        title="Analytics"
        subtitle="Training performance at a glance across all consultants."
        className="mb-7 anim-rise"
      />
      <div className="space-y-6 anim-rise" style={{ animationDelay: "60ms" }}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <StatTile icon="UserCheck" value={ADMIN_STATS.activeAgents} label="Active agents" tone="teal" delta={ADMIN_STATS.activeDelta} />
          <StatTile icon="GraduationCap" value={`${ADMIN_STATS.completionRate}%`} label="Completion rate" tone="success" delta={ADMIN_STATS.completionDelta} />
          <StatTile icon="Star" value={`${ADMIN_STATS.avgScore}%`} label="Avg. quiz score" tone="gold" delta={ADMIN_STATS.avgDelta} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <Card className="lg:col-span-3 p-6">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-bold text-ink text-[16px]">Monthly enrollments</h3>
              <Tag tone="success" icon="TrendingUp">+38% YTD</Tag>
            </div>
            <p className="text-[13px] text-muted mb-4">New course enrollments across all agents</p>
            <AreaChart data={ENROLLMENT_TREND} />
          </Card>
          <Card className="lg:col-span-2 p-6">
            <h3 className="font-bold text-ink text-[16px]">Completion by course</h3>
            <p className="text-[13px] text-muted mb-5">Share of assigned agents finished</p>
            <div className="space-y-3.5">
              {COURSE_COMPLETION.map((c) => (
                <div key={c.name}>
                  <div className="flex items-center justify-between text-[13px] mb-1.5">
                    <span className="text-ink/80 font-medium truncate pr-2">{c.name}</span>
                    <span className="font-semibold text-ink tabular-nums">{c.pct}%</span>
                  </div>
                  <ProgressBar value={c.pct} tone={c.pct > 80 ? "success" : c.pct > 65 ? "teal" : "gold"} height={7} />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ---------- SVG area chart ---------- */
function AreaChart({ data }) {
  const W = 560, H = 220, pad = { l: 34, r: 16, t: 16, b: 28 };
  const max = Math.max(...data.map((d) => d.v)) * 1.15;
  const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
  const x = (i) => pad.l + (i / (data.length - 1)) * iw;
  const y = (v) => pad.t + ih - (v / max) * ih;
  const [grow, setGrow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setGrow(true), 150); return () => clearTimeout(t); }, []);
  const linePts = data.map((d, i) => `${x(i)},${y(d.v)}`).join(" ");
  const areaPts = `${pad.l},${pad.t + ih} ${linePts} ${x(data.length - 1)},${pad.t + ih}`;
  const grids = [0, 0.25, 0.5, 0.75, 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <defs>
        <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2EA6A6" stopOpacity="0.28" /><stop offset="100%" stopColor="#2EA6A6" stopOpacity="0" /></linearGradient>
        <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#0B3D5C" /><stop offset="100%" stopColor="#2EA6A6" /></linearGradient>
      </defs>
      {grids.map((g, i) => <line key={i} x1={pad.l} x2={W - pad.r} y1={pad.t + ih * g} y2={pad.t + ih * g} stroke="#E8EBEF" strokeWidth="1" />)}
      {grids.map((g, i) => <text key={"t" + i} x={pad.l - 8} y={pad.t + ih * g + 4} textAnchor="end" className="fill-[#5A6573]" style={{ fontSize: 10 }}>{Math.round(max * (1 - g))}</text>)}
      <polygon points={areaPts} fill="url(#areaFill)" style={{ opacity: grow ? 1 : 0, transition: "opacity 900ms ease" }} />
      <polyline points={linePts} fill="none" stroke="url(#lineStroke)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 1400, strokeDashoffset: grow ? 0 : 1400, transition: "stroke-dashoffset 1300ms cubic-bezier(.4,0,.2,1)" }} />
      {data.map((d, i) => (
        <g key={i} style={{ opacity: grow ? 1 : 0, transition: `opacity 400ms ease ${600 + i * 80}ms` }}>
          <circle cx={x(i)} cy={y(d.v)} r="4.5" fill="#fff" stroke="#2EA6A6" strokeWidth="2.5" />
          <text x={x(i)} y={H - 8} textAnchor="middle" className="fill-[#5A6573]" style={{ fontSize: 11, fontWeight: 600 }}>{d.m}</text>
        </g>
      ))}
    </svg>
  );
}

/* ---------- Shared course form (Add + Edit) ---------- */
const TOPIC_HUE = { Sales: 196, Product: 178, Skills: 210, Advanced: 188 };

function CourseForm({ initial, nav, isEdit = false }) {
  const [form, setForm] = useState({
    title:       initial?.title       || "",
    subtitle:    initial?.subtitle    || "",
    description: initial?.description || "",
    level:       initial?.level       || "Beginner",
    duration:    initial?.duration    || "1h 00m",
    topic:       initial?.topic       || "Sales",
    modules: initial?.modules?.map((m) => ({
      type: m.type, title: m.title, duration: m.duration || "10 min",
    })) || [
      { type: "video",   title: "Course introduction", duration: "10 min" },
      { type: "reading", title: "Core concepts",        duration: "12 min" },
      { type: "quiz",    title: "Knowledge check",      duration: "8 min"  },
    ],
  });
  const [picker, setPicker]   = useState(false);
  const [saved, setSaved]     = useState(false);

  const set    = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const setMod = (i, k, v) => setForm((f) => ({ ...f, modules: f.modules.map((m, j) => j === i ? { ...m, [k]: v } : m) }));
  const removeMod = (i) => setForm((f) => ({ ...f, modules: f.modules.filter((_, j) => j !== i) }));
  const addMod = (type) => {
    const title = { video: "New video lesson", reading: "New reading", quiz: "New quiz" }[type];
    setForm((f) => ({ ...f, modules: [...f.modules, { type, title, duration: "10 min" }] }));
    setPicker(false);
  };

  const publish = () => { setSaved(true); setTimeout(() => nav.go("manage"), 2000); };

  const hue = TOPIC_HUE[form.topic] || 196;
  const inp = "w-full h-11 px-3.5 rounded-xl border border-line bg-white text-[14px] text-ink placeholder:text-muted/70 focus:outline-none focus:border-teal focus:ring-4 focus:ring-teal/10 transition-all";

  /* ── Success state ── */
  if (saved) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-8 anim-rise">
        <div className="w-20 h-20 rounded-2xl bg-success/12 grid place-items-center mb-5">
          <Icon name="CircleCheckBig" size={38} className="text-success" />
        </div>
        <h2 className="text-[28px] font-bold text-ink tracking-tight">
          Course {isEdit ? "updated!" : "published!"}
        </h2>
        <p className="text-muted text-[15px] mt-2 max-w-[380px] leading-relaxed">
          {isEdit
            ? `"${form.title || "Course"}" has been saved and agents will see the changes immediately.`
            : `"${form.title || "New course"}" is now live and has been added to the training library.`}
        </p>
        <div className="mt-5 flex items-center gap-2 text-[13px] text-muted/60">
          <Icon name="Loader" size={14} className="animate-spin" /> Returning to course list…
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1100px] mx-auto px-8 py-9 page-pad anim-rise">
      <button onClick={() => nav.go("manage")} className="inline-flex items-center gap-2 text-[14px] font-semibold text-muted hover:text-ink mb-5 transition-colors">
        <Icon name="ArrowLeft" size={17} /> Back to courses
      </button>

      <div className="flex items-center justify-between mb-7">
        <div>
          <h1 className="text-[26px] font-bold text-ink tracking-tight">
            {isEdit ? "Edit course" : "Create a new course"}
          </h1>
          <p className="text-muted text-[14px] mt-1">
            {isEdit ? "Update the details and module structure below." : "Build your curriculum module by module."}
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => nav.go("manage")}>Cancel</Button>
          <Button
            variant="primary" icon="Check"
            onClick={publish}
            disabled={!form.title.trim()}
            className={!form.title.trim() ? "opacity-40 pointer-events-none" : ""}
          >
            {isEdit ? "Save changes" : "Publish course"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
        {/* ── Left: form ── */}
        <div className="space-y-5">
          <Card className="p-6 space-y-5">
            <h3 className="font-bold text-ink text-[15px] flex items-center gap-2">
              <Icon name="Info" size={17} className="text-teal" /> Course details
            </h3>

            <div>
              <label className="block text-[13px] font-semibold text-ink mb-1.5">Course title</label>
              <input className={inp} value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="e.g. Cruise Loyalty & Repeat Bookings" />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-ink mb-1.5">Subtitle</label>
              <input className={inp} value={form.subtitle} onChange={(e) => set("subtitle", e.target.value)} placeholder="A one-line hook shown on the course card" />
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-ink mb-1.5">Description</label>
              <textarea rows={3} className={inp.replace("h-11", "h-auto") + " py-2.5 resize-none"} value={form.description} onChange={(e) => set("description", e.target.value)} placeholder="What agents will learn and why it matters" />
              <p className="text-[12px] text-muted mt-1.5">Shown on the course detail hero</p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-[13px] font-semibold text-ink mb-1.5">Difficulty</label>
                <div className="relative">
                  <select className={inp + " appearance-none pr-9"} value={form.level} onChange={(e) => set("level", e.target.value)}>
                    <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                  </select>
                  <Icon name="ChevronDown" size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-ink mb-1.5">Duration</label>
                <input className={inp} value={form.duration} onChange={(e) => set("duration", e.target.value)} placeholder="1h 00m" />
              </div>
              <div>
                <label className="block text-[13px] font-semibold text-ink mb-1.5">Topic</label>
                <div className="relative">
                  <select className={inp + " appearance-none pr-9"} value={form.topic} onChange={(e) => set("topic", e.target.value)}>
                    {Object.keys(TOPIC_HUE).map((t) => <option key={t}>{t}</option>)}
                  </select>
                  <Icon name="ChevronDown" size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-ink mb-1.5">Cover image</label>
              <div className="rounded-xl border-2 border-dashed border-line bg-mist/50 p-6 text-center hover:border-teal/40 hover:bg-teal/[0.03] transition-colors cursor-pointer">
                <div className="w-11 h-11 rounded-xl bg-teal/12 text-teal grid place-items-center mx-auto mb-2.5">
                  <Icon name="ImageUp" size={20} />
                </div>
                <div className="text-[13.5px] font-semibold text-ink">Drop an image or browse</div>
                <div className="text-[12px] text-muted mt-0.5">PNG or JPG · 1280×720 recommended</div>
              </div>
            </div>
          </Card>

          {/* Module builder */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-ink text-[15px] flex items-center gap-2">
                <Icon name="Layers" size={17} className="text-teal" /> Modules
              </h3>
              <span className="text-[12.5px] text-muted font-medium">{form.modules.length} module{form.modules.length !== 1 ? "s" : ""}</span>
            </div>

            <div className="space-y-2.5">
              {form.modules.map((m, i) => {
                const meta = MODULE_META[m.type];
                return (
                  <div key={i} className="group flex items-center gap-3 rounded-xl border border-line bg-white p-3 hover:border-navy/20 hover:shadow-soft transition-all">
                    <div className="text-ink/20 cursor-grab hover:text-muted shrink-0">
                      <Icon name="GripVertical" size={18} />
                    </div>
                    <div className={`w-9 h-9 rounded-lg grid place-items-center shrink-0 ${meta.tone === "teal" ? "bg-teal/12 text-teal" : meta.tone === "gold" ? "bg-gold/15 text-[#b07d2c]" : "bg-navy/8 text-navy"}`}>
                      <Icon name={meta.icon} size={17} />
                    </div>
                    <div className="flex-1 min-w-0 flex items-center gap-3">
                      <input
                        value={m.title}
                        onChange={(e) => setMod(i, "title", e.target.value)}
                        className="flex-1 bg-transparent text-[14px] font-semibold text-ink focus:outline-none min-w-0"
                      />
                      <input
                        value={m.duration}
                        onChange={(e) => setMod(i, "duration", e.target.value)}
                        className="w-20 text-right bg-transparent text-[12.5px] text-muted font-medium focus:outline-none shrink-0"
                      />
                    </div>
                    <span className="text-[11px] text-muted font-semibold uppercase tracking-wide shrink-0 hidden sm:block">
                      {meta.label}
                    </span>
                    <button
                      onClick={() => removeMod(i)}
                      className="w-8 h-8 rounded-lg grid place-items-center text-ink/25 hover:text-warn hover:bg-warn/10 transition-colors opacity-0 group-hover:opacity-100 shrink-0"
                    >
                      <Icon name="Trash2" size={16} />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-3">
              {picker ? (
                <div className="grid grid-cols-3 gap-2.5">
                  {[{ type: "video", icon: "Video", label: "Video" }, { type: "reading", icon: "BookOpen", label: "Reading" }, { type: "quiz", icon: "ClipboardCheck", label: "Quiz" }].map((t) => (
                    <button key={t.type} onClick={() => addMod(t.type)}
                      className="flex flex-col items-center gap-2 rounded-xl border-2 border-line hover:border-teal hover:bg-teal/[0.05] p-4 transition-all"
                    >
                      <Icon name={t.icon} size={22} className="text-navy" />
                      <span className="text-[13px] font-semibold text-ink">{t.label}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <button onClick={() => setPicker(true)}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line hover:border-teal/50 hover:bg-teal/[0.03] py-3.5 text-[14px] font-semibold text-muted hover:text-teal transition-all"
                >
                  <Icon name="Plus" size={18} /> Add module
                </button>
              )}
            </div>
          </Card>
        </div>

        {/* ── Right: live preview ── */}
        <div className="sticky top-6 space-y-4">
          <div className="text-[11.5px] font-bold text-muted uppercase tracking-wider px-1">Live preview</div>

          {/* Course card preview */}
          <Card className="overflow-hidden">
            <div className="relative h-36">
              <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(135deg, hsl(${hue} 55% 22%) 0%, hsl(${hue - 14} 48% 34%) 55%, hsl(${hue + 8} 46% 46%) 100%)` }}
              />
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-semibold bg-white/90 text-ink">
                  {form.level}
                </span>
              </div>
              <div className="absolute inset-0 flex items-end p-4">
                <div className="text-white font-bold text-[15px] leading-tight line-clamp-2" style={{ textShadow: "0 1px 8px rgba(0,0,0,.4)" }}>
                  {form.title || <span className="opacity-50">Course title</span>}
                </div>
              </div>
            </div>
            <div className="p-4">
              <p className="text-muted text-[13px] leading-relaxed line-clamp-2">
                {form.description || form.subtitle || <span className="text-muted/50 italic">Description will appear here</span>}
              </p>
              <div className="flex items-center gap-4 mt-3 pt-3 border-t border-line text-[12px] text-muted font-medium">
                <span className="flex items-center gap-1.5"><Icon name="Layers" size={13} />{form.modules.length} modules</span>
                <span className="flex items-center gap-1.5"><Icon name="Clock" size={13} />{form.duration || "—"}</span>
              </div>
            </div>
          </Card>

          {/* Module list preview */}
          {form.modules.length > 0 && (
            <div className="space-y-1.5">
              {form.modules.map((m, i) => {
                const meta = MODULE_META[m.type];
                return (
                  <div key={i} className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-white border border-line text-[12.5px]">
                    <div className={`w-5 h-5 rounded grid place-items-center shrink-0 ${meta.tone === "teal" ? "bg-teal/12 text-teal" : meta.tone === "gold" ? "bg-gold/15 text-[#b07d2c]" : "bg-navy/8 text-navy"}`}>
                      <Icon name={meta.icon} size={13} />
                    </div>
                    <span className="text-ink font-medium truncate flex-1">{m.title || <span className="text-muted italic">Untitled</span>}</span>
                    <span className="text-muted shrink-0">{m.duration}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function AddCourse({ nav }) {
  return <CourseForm nav={nav} />;
}

function EditCourse({ course, nav }) {
  return <CourseForm initial={course} nav={nav} isEdit />;
}

export { ManageCourses, AgentsScreen, AnalyticsScreen, AddCourse, EditCourse, AreaChart };

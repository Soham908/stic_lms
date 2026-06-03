/* ============================================================
   SeaScholar LMS — LEARN: Dashboard + Course Detail + shared CourseCard
   ============================================================ */
import React, { useState, useEffect, useContext } from 'react';
import { Icon, Button, Tag, Card, ProgressBar, ProgressRing, PhotoCover, TweakCtx, StatTile, MODULE_META } from './ui';
import { AGENT, COURSES, LEARNING_PATH, NOTIFICATIONS, EARNED_CERTIFICATES } from './data';

function courseProgress(course, state) {
  const done = state[course.id] && state[course.id].done || [];
  return Math.round(done.length / course.modules.length * 100);
}
function nextModuleIndex(course, state) {
  const done = state[course.id] && state[course.id].done || [];
  const idx = course.modules.findIndex((m) => !done.includes(m.id));
  return idx === -1 ? 0 : idx;
}

/* ---------- Shared course card ---------- */
function CourseCard({ course, progress, onClick }) {
  const done = progress === 100;
  return (
    <Card hover className="overflow-hidden cursor-pointer flex flex-col h-full" onClick={onClick}>
      <div className="relative">
        <PhotoCover imgKey={course.img} hue={course.hue} className="h-36" compact icon={done ? "BadgeCheck" : "Ship"} overlay="soft" />
        <div className="absolute top-3 left-3 flex gap-2">
          <Tag tone="neutral" className="!bg-white/90 backdrop-blur !text-ink">{course.level}</Tag>
          {done && <Tag tone="success" icon="Check" className="!bg-white/90 backdrop-blur">Certified</Tag>}
        </div>
        {progress > 0 && !done &&
        <div className="absolute bottom-3 right-3">
            <div className="bg-white/95 backdrop-blur rounded-full p-0.5 shadow-soft">
              <ProgressRing value={progress} size={42} stroke={5} labelClass="!text-[11px]" />
            </div>
          </div>
        }
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-ink text-[16px] leading-snug tracking-tight">{course.title}</h3>
        <p className="text-muted text-[13px] mt-2 leading-relaxed line-clamp-2 flex-1">{course.description}</p>
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-line text-[12.5px] text-muted font-medium">
          <span className="flex items-center gap-1.5"><Icon name="Layers" size={14} stroke={2} />{course.moduleCount} modules</span>
          <span className="flex items-center gap-1.5"><Icon name="Clock" size={14} stroke={2} />{course.duration}</span>
          <span className="flex items-center gap-1 ml-auto text-[#b07d2c]"><Icon name="Star" size={14} stroke={2} className="fill-current" />{course.rating}</span>
        </div>
      </div>
    </Card>);

}

/* ---------- Notifications carousel (single rotating slot) ---------- */
function NotificationsCarousel({ nav }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const items = NOTIFICATIONS;
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % items.length), 5000);
    return () => clearInterval(t);
  }, [paused, items.length]);
  const n = items[i];
  const toneText = { gold: "!text-[#9a6a1f]", teal: "!text-[#1d7878]", navy: "!text-navy", success: "!text-[#2c7d57]" }[n.tone];
  const dest = { n1: () => nav.openCourse("shore-excursions"), n2: () => nav.go("packages"), n3: () => nav.openCourse("cabin-categories"), n4: () => nav.go("packages") }[n.id];

  return (
    <Card className="overflow-hidden h-full flex flex-col" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div key={i} className="relative flex-1 min-h-[150px]" style={{ animation: "slideInRight .45s cubic-bezier(.22,1,.36,1)" }}>
        <PhotoCover imgKey={n.img} hue={196} className="absolute inset-0" overlay="bottom" />
        <div className="absolute inset-0 p-5 flex flex-col">
          <Tag tone={n.tone} icon={n.icon} className={`!bg-white/90 backdrop-blur ${toneText} self-start`}>{n.kind}</Tag>
          <div className="mt-auto">
            <h4 className="text-white font-bold text-[17px] leading-tight tracking-tight" style={{ textShadow: "0 1px 12px rgba(0,0,0,.5)" }}>{n.title}</h4>
          </div>
        </div>
      </div>
      <div className="p-5">
        <p className="text-[13px] text-ink/75 leading-relaxed line-clamp-2">{n.body}</p>
        <div className="flex items-center justify-between mt-4">
          <button onClick={dest} className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-teal hover:gap-2.5 transition-all">
            {n.cta} <Icon name="ArrowRight" size={15} stroke={2.4} />
          </button>
          <div className="flex items-center gap-1.5">
            {items.map((_, k) =>
            <button key={k} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-all ${k === i ? "w-5 bg-navy" : "w-1.5 bg-ink/20 hover:bg-ink/35"}`} />
            )}
          </div>
        </div>
      </div>
    </Card>);

}

/* ---------- Certified Cruise Specialist learning path ---------- */
function LearningPath({ nav, courseState }) {
  const steps = LEARNING_PATH.steps.map((id) => COURSES.find((c) => c.id === id));
  const done = steps.filter((c) => courseProgress(c, courseState) === 100).length;
  const pct = Math.round(done / steps.length * 100);
  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr]">
        {/* credential panel */}
        <div className="relative p-7 flex flex-col justify-center" style={{ background: "linear-gradient(135deg,#0B3D5C,#176d80 70%,#2EA6A6)" }}>
          <div className="absolute top-4 right-4 text-white/15"><Icon name="ShipWheel" size={64} stroke={1.4} /></div>
          <Tag tone="gold" className="!bg-gold/90 !text-[#3a2a12] self-start" icon="Award">Learning path</Tag>
          <h3 className="text-white font-bold text-[22px] tracking-tight mt-3 leading-tight">{LEARNING_PATH.title}</h3>
          <p className="text-white/70 text-[13.5px] mt-1.5 leading-relaxed">{LEARNING_PATH.subtitle}</p>
          <div className="flex items-center gap-3 mt-5">
            <div className="flex-1"><ProgressBar value={pct} tone="gold" /></div>
            <span className="text-white font-bold text-[14px] tabular-nums">{done}/{steps.length}</span>
          </div>
        </div>
        {/* steps */}
        <div className="p-6 flex items-center">
          <div className="flex items-center w-full">
            {steps.map((c, k) => {
              const p = courseProgress(c, courseState);
              const complete = p === 100;
              const current = !complete && (k === 0 || courseProgress(steps[k - 1], courseState) === 100);
              return (
                <React.Fragment key={c.id}>
                  <button onClick={() => nav.openCourse(c.id)} className="group flex-1 flex flex-col items-center text-center px-2">
                    <div className={`w-14 h-14 rounded-2xl grid place-items-center mb-3 transition-all group-hover:-translate-y-0.5 ${complete ? "bg-success text-white shadow-soft" : current ? "bg-teal/12 text-teal ring-2 ring-teal/30" : "bg-ink/5 text-ink/35"}`}>
                      <Icon name={complete ? "Check" : current ? "Play" : "Lock"} size={24} stroke={2.2} />
                    </div>
                    <div className="text-[11px] font-bold text-muted uppercase tracking-wider mb-0.5">Course {k + 1}</div>
                    <div className={`text-[13.5px] font-semibold leading-snug ${complete || current ? "text-ink" : "text-muted"}`}>{c.title}</div>
                    {p > 0 && p < 100 && <div className="text-[11.5px] text-teal font-semibold mt-1">{p}% complete</div>}
                    {complete && <div className="text-[11.5px] text-success font-semibold mt-1">Completed</div>}
                  </button>
                  {k < steps.length - 1 && <div className="w-10 h-0.5 bg-line shrink-0 -mt-8" />}
                </React.Fragment>);

            })}
          </div>
        </div>
      </div>
    </Card>);

}

/* ---------- DASHBOARD ---------- */
function Dashboard({ nav, courseState }) {
  const tw = useContext(TweakCtx);
  const featured = COURSES.find((c) => c.id === "selling-cruises");
  const fProgress = courseProgress(featured, courseState);
  const fNext = nextModuleIndex(featured, courseState);
  const fModule = featured.modules[fNext];

  const inProgress = COURSES.filter((c) => {const p = courseProgress(c, courseState);return p > 0 && p < 100;}).length;
  const certificates = Object.values(courseState).filter((s) => s.certified).length || EARNED_CERTIFICATES.length;
  const completed = Math.max(COURSES.filter((c) => courseProgress(c, courseState) === 100).length, certificates);

  const stats = [
  { icon: "BookOpenCheck", v: inProgress, l: "In progress", tone: "teal" },
  { icon: "CircleCheckBig", v: completed, l: "Completed", tone: "success" },
  { icon: "Award", v: certificates, l: "Certificates", tone: "gold" }];


  return (
    <div className="max-w-[1200px] mx-auto px-8 py-9 page-pad">
      {/* Greeting */}
      <div className="flex items-end justify-between gap-6 mb-7 anim-rise">
        <div>
          <div className="text-teal font-semibold text-[14px] tracking-wide mb-1">Good morning, {AGENT.firstName} ☀</div>
          <h1 className="text-[32px] leading-tight font-bold text-ink tracking-tight" style={{ textAlign: "left" }}>{tw.greeting || "Ready to set sail today?"}</h1>
          <p className="text-muted mt-2 text-[15px]">You're <span className="text-ink font-semibold">3 modules</span> from your next certificate. Let's keep the momentum.</p>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-2.5 bg-white border border-line rounded-2xl px-4 py-3 shadow-soft">
            <div className="w-9 h-9 rounded-xl bg-gold/15 grid place-items-center"><Icon name="Flame" size={19} className="text-[#d98a3a]" stroke={2.2} /></div>
            <div><div className="text-[19px] font-bold text-ink leading-none tabular-nums">{AGENT.streak}</div><div className="text-[11px] text-muted font-medium">day streak</div></div>
          </div>
          <div className="flex items-center gap-2.5 bg-white border border-line rounded-2xl px-4 py-3 shadow-soft">
            <div className="w-9 h-9 rounded-xl bg-teal/12 grid place-items-center"><Icon name="Sparkles" size={18} className="text-teal" stroke={2.2} /></div>
            <div><div className="text-[19px] font-bold text-ink leading-none tabular-nums">{AGENT.xp.toLocaleString()}</div><div className="text-[11px] text-muted font-medium">XP earned</div></div>
          </div>
        </div>
      </div>

      {/* Continue + Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 anim-rise" style={{ animationDelay: "60ms" }}>
          <Card className="overflow-hidden h-full flex flex-col sm:flex-row" hover>
            <div className="relative sm:w-[44%] min-h-[200px]">
              <PhotoCover imgKey={featured.img} hue={featured.hue} className="absolute inset-0" overlay="soft" />
              <div className="absolute top-4 left-4"><Tag tone="gold" icon="Bookmark" className="!bg-white/90 !text-[#9a6a1f] backdrop-blur">Continue learning</Tag></div>
            </div>
            <div className="flex-1 p-7 flex flex-col">
              <div className="text-[13px] font-semibold text-teal mb-1.5">{featured.level} · {featured.duration}</div>
              <h3 className="text-[22px] font-bold text-ink leading-tight tracking-tight">{featured.title}</h3>
              <p className="text-muted text-[14px] mt-2 leading-relaxed line-clamp-2">{featured.description}</p>
              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between text-[13px] mb-2">
                  <span className="text-muted">Up next · <span className="text-ink font-semibold">{fModule.title}</span></span>
                  <span className="font-semibold text-ink tabular-nums">{fProgress}%</span>
                </div>
                <ProgressBar value={fProgress} tone="navy" className="mb-5" />
                <Button variant="primary" size="lg" iconRight="ArrowRight" onClick={() => nav.openModule(featured.id, fNext)}>Resume course</Button>
              </div>
            </div>
          </Card>
        </div>
        <div className="anim-rise" style={{ animationDelay: "120ms" }}>
          <NotificationsCarousel nav={nav} />
        </div>
      </div>

      {/* Stat tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10 anim-rise" style={{ animationDelay: "160ms" }}>
        {stats.map((s) => <StatTile key={s.l} icon={s.icon} value={s.v} label={s.l} tone={s.tone} />)}
      </div>

      {/* Learning path */}
      <div className="mb-10 anim-rise" style={{ animationDelay: "180ms" }}>
        <LearningPath nav={nav} courseState={courseState} />
      </div>

      {/* Course grid */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-[22px] font-bold text-ink tracking-tight">Your training library</h2>
          <p className="text-muted text-[14px] mt-0.5">Five courses curated for cruise specialists</p>
        </div>
        <button onClick={() => nav.go("courses")} className="hidden sm:inline-flex items-center gap-1.5 text-[13.5px] font-bold text-teal hover:gap-2.5 transition-all">
          View all <Icon name="ArrowRight" size={15} stroke={2.4} />
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {COURSES.slice(0, 3).map((c, i) => {
          const p = courseProgress(c, courseState);
          return (
            <div key={c.id} className="anim-rise" style={{ animationDelay: `${i * 70}ms` }}>
              <CourseCard course={c} progress={p} onClick={() => nav.openCourse(c.id)} />
            </div>);

        })}
      </div>
    </div>);

}

/* ---------- COURSE DETAIL ---------- */
function CourseDetail({ course, nav, courseState }) {
  const done = courseState[course.id] && courseState[course.id].done || [];
  const progress = courseProgress(course, courseState);
  const nextIdx = nextModuleIndex(course, courseState);
  const started = progress > 0;
  const allDone = progress === 100;

  return (
    <div className="max-w-[1080px] mx-auto px-8 py-8 page-pad">
      <button onClick={() => nav.go("courses")} className="inline-flex items-center gap-2 text-[14px] font-semibold text-muted hover:text-ink mb-6 transition-colors">
        <Icon name="ArrowLeft" size={17} /> Back to courses
      </button>

      {/* Hero */}
      <Card className="overflow-hidden mb-8 anim-rise">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative min-h-[260px]">
            <PhotoCover imgKey={course.img} hue={course.hue} className="absolute inset-0" overlay="bottom" />
            <div className="absolute inset-0 flex flex-col justify-between p-7">
              <div className="flex gap-2">
                <Tag tone="neutral" className="!bg-white/90 !text-ink backdrop-blur">{course.level}</Tag>
                <Tag tone="neutral" className="!bg-white/90 !text-ink backdrop-blur" icon="Clock">{course.duration}</Tag>
              </div>
              <div className="flex items-center gap-4 text-white text-[13px] font-medium">
                <span className="flex items-center gap-1.5"><Icon name="Star" size={15} className="fill-current text-gold" />{course.rating}</span>
                <span className="flex items-center gap-1.5"><Icon name="Users" size={15} />{course.learners.toLocaleString()} learners</span>
              </div>
            </div>
          </div>
          <div className="p-8 flex flex-col">
            <div className="text-[13px] font-semibold text-teal mb-1.5">{course.subtitle}</div>
            <h1 className="text-[27px] font-bold text-ink leading-tight tracking-tight">{course.title}</h1>
            <p className="text-muted text-[14.5px] mt-3 leading-relaxed">{course.description}</p>
            <div className="mt-auto pt-6">
              {started && !allDone &&
              <div className="flex items-center justify-between text-[13px] mb-2">
                  <span className="text-muted">Your progress</span>
                  <span className="font-semibold text-ink tabular-nums">{progress}%</span>
                </div>
              }
              {started && !allDone && <ProgressBar value={progress} tone="navy" className="mb-5" />}
              <div className="flex gap-3">
                <Button variant="primary" size="lg" iconRight="ArrowRight" onClick={() => nav.openModule(course.id, nextIdx)}>
                  {allDone ? "Review course" : started ? "Resume course" : "Start course"}
                </Button>
                {allDone && <Button variant="gold" size="lg" icon="Award" onClick={() => nav.openCompletion(course.id)}>Certificate</Button>}
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Module stepper */}
        <div className="lg:col-span-2 anim-rise" style={{ animationDelay: "80ms" }}>
          <h2 className="text-[18px] font-bold text-ink mb-4 tracking-tight">Course content</h2>
          <div className="relative">
            <div className="absolute left-[19px] top-3 bottom-3 w-0.5 bg-line" />
            <div className="space-y-3">
              {course.modules.map((m, i) => {
                const meta = MODULE_META[m.type];
                const completed = done.includes(m.id);
                return (
                  <div key={m.id} onClick={() => nav.openModule(course.id, i)}
                  className="relative flex items-center gap-4 bg-white border border-line rounded-2xl p-4 pl-5 transition-all hover:border-navy/25 hover:shadow-soft cursor-pointer hover:-translate-y-0.5">
                    <div className={`relative z-10 w-10 h-10 rounded-xl grid place-items-center shrink-0 ${completed ? "bg-success text-white" : meta.tone === "teal" ? "bg-teal/12 text-teal" : meta.tone === "gold" ? "bg-gold/15 text-[#b07d2c]" : "bg-navy/8 text-navy"}`}>
                      <Icon name={completed ? "Check" : meta.icon} size={18} stroke={2.2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-muted uppercase tracking-wider">{meta.label}</span>
                        <span className="text-ink/20">·</span>
                        <span className="text-[12px] text-muted font-medium">{m.duration}</span>
                      </div>
                      <div className="font-semibold text-ink text-[15px] mt-0.5 truncate">{m.title}</div>
                    </div>
                    {completed ? <Tag tone="success" icon="Check">Done</Tag> : <Icon name="ChevronRight" size={20} className="text-muted" />}
                  </div>);

              })}
            </div>
          </div>
        </div>

        {/* What you'll learn */}
        <div className="anim-rise" style={{ animationDelay: "140ms" }}>
          <Card className="p-6 sticky top-6">
            <h3 className="font-bold text-ink text-[16px] mb-4 flex items-center gap-2"><Icon name="Target" size={18} className="text-teal" /> What you'll learn</h3>
            <ul className="space-y-3">
              {course.outcomes.map((o, i) =>
              <li key={i} className="flex gap-3 text-[14px] text-ink/80 leading-snug">
                  <Icon name="Check" size={17} className="text-success shrink-0 mt-0.5" stroke={2.6} />
                  <span>{o}</span>
                </li>
              )}
            </ul>
            <div className="border-t border-line mt-6 pt-5 grid grid-cols-2 gap-4 text-center">
              <div><div className="text-[20px] font-bold text-ink tabular-nums">{course.moduleCount}</div><div className="text-[12px] text-muted">Modules</div></div>
              <div><div className="text-[20px] font-bold text-ink tabular-nums">{course.duration}</div><div className="text-[12px] text-muted">Duration</div></div>
            </div>
          </Card>
        </div>
      </div>
    </div>);

}

export { Dashboard, CourseDetail, CourseCard, courseProgress, nextModuleIndex };;
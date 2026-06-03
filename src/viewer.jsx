/* ============================================================
   SeaScholar LMS — Content Viewer (video + reading/slides)
   ============================================================ */
import React, { useState, useEffect, useRef } from 'react';
import { Icon, Button, Tag, Card, PhotoCover, MODULE_META } from './ui';
import { QuizModule } from './quiz';

/* ---------- Custom video player ---------- */
function VideoPlayer({ module, hue, imgKey }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const start = () => {
    const v = ref.current;
    if (!v) return;
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(true));
  };
  return (
    <div className="relative rounded-2xl overflow-hidden bg-navy shadow-lift group" style={{ aspectRatio: "16 / 9" }}>
      <video
        ref={ref}
        className="absolute inset-0 w-full h-full object-cover bg-navy"
        src={module.videoUrl}
        controls={playing}
        playsInline
        preload="metadata"
        onCanPlay={() => setReady(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {!playing && (
        <button onClick={start} className="absolute inset-0 w-full h-full text-left">
          <PhotoCover imgKey={imgKey || module.img || "shipOcean"} hue={hue} className="absolute inset-0" icon="Clapperboard" overlay="bottom" />
          {/* play */}
          <div className="absolute inset-0 grid place-items-center">
            <div className="w-20 h-20 rounded-full bg-white/95 backdrop-blur grid place-items-center shadow-lift transition-transform duration-300 group-hover:scale-110">
              <Icon name="Play" size={30} className="text-navy translate-x-0.5 fill-navy" stroke={1} />
            </div>
          </div>
          <div className="absolute top-5 left-6 right-6 flex items-center gap-2 text-white/90">
            <Tag tone="teal" icon="Video" className="!bg-white/15 !text-white backdrop-blur">Lesson video</Tag>
            <span className="text-[13px] font-medium ml-auto flex items-center gap-1.5"><Icon name="Clock" size={14} />{module.duration}</span>
          </div>
          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="text-white text-[19px] font-bold leading-tight" style={{ textShadow: "0 1px 14px rgba(0,0,0,.4)" }}>{module.title}</h3>
          </div>
        </button>
      )}
    </div>
  );
}

/* ---------- Reading / slides module ---------- */
function ReadingModule({ module, onReachedEnd }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const slides = module.slides;
  const slide = slides[i];
  const atEnd = i === slides.length - 1;

  useEffect(() => { if (atEnd) onReachedEnd && onReachedEnd(); }, [atEnd]);

  const go = (d) => {
    const ni = Math.min(slides.length - 1, Math.max(0, i + d));
    if (ni !== i) { setDir(d); setI(ni); }
  };

  return (
    <div>
      <div className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
        {/* top reading bar */}
        <div className="flex items-center justify-between px-6 py-3.5 border-b border-line bg-mist/60">
          <Tag tone="navy" icon="BookOpen">Reading</Tag>
          <div className="flex items-center gap-1.5">
            {slides.map((_, k) => (
              <div key={k} className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-7 bg-navy" : k < i ? "w-1.5 bg-teal" : "w-1.5 bg-ink/15"}`} />
            ))}
          </div>
        </div>
        {/* slide body */}
        <div key={i} className="px-9 py-9 md:px-12 md:py-11 min-h-[360px]" style={{ animation: `slideIn${dir > 0 ? "Right" : "Left"} .42s cubic-bezier(.22,1,.36,1)` }}>
          <div className="text-[12.5px] font-bold text-teal uppercase tracking-wider mb-3">{slide.kicker}</div>
          <h2 className="text-[26px] md:text-[29px] font-bold text-ink leading-[1.18] tracking-tight max-w-[620px]">{slide.heading}</h2>
          <div className="mt-5 space-y-4 max-w-[640px]">
            {slide.body && slide.body.map((p, k) => (
              <p key={k} className="text-[16px] leading-[1.72] text-ink/75">{p}</p>
            ))}
            {slide.list && (
              <ul className="space-y-3.5 mt-2">
                {slide.list.map((it, k) => (
                  <li key={k} className="flex gap-3.5">
                    <div className="w-7 h-7 rounded-lg bg-teal/12 text-teal grid place-items-center shrink-0 mt-0.5 font-bold text-[13px]">{k + 1}</div>
                    <div>
                      <div className="font-semibold text-ink text-[15.5px]">{it.t}</div>
                      <div className="text-[15px] text-ink/70 leading-relaxed mt-0.5">{it.d}</div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {slide.callout && (
              <div className="mt-6 rounded-2xl border border-teal/20 bg-teal/[0.06] p-5 flex gap-4">
                <div className="w-9 h-9 rounded-xl bg-teal/15 text-teal grid place-items-center shrink-0"><Icon name="Lightbulb" size={19} /></div>
                <div>
                  <div className="text-[11px] font-bold text-[#1d7878] uppercase tracking-wider mb-1">{slide.callout.label}</div>
                  <p className="text-[15px] leading-relaxed text-ink/80">{slide.callout.text}</p>
                </div>
              </div>
            )}
          </div>
        </div>
        {/* slide nav */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-line bg-mist/40">
          <Button variant="outline" size="sm" icon="ChevronLeft" onClick={() => go(-1)} disabled={i === 0} className={i === 0 ? "opacity-40 pointer-events-none" : ""}>Previous</Button>
          <span className="text-[13px] font-semibold text-muted tabular-nums">Page {i + 1} of {slides.length}</span>
          <Button variant={atEnd ? "ghost" : "navy"} size="sm" iconRight="ChevronRight" onClick={() => go(1)} disabled={atEnd} className={atEnd ? "opacity-40 pointer-events-none" : ""}>Next</Button>
        </div>
      </div>
      {!atEnd && (
        <p className="text-center text-[13px] text-muted mt-4">Read through all {slides.length} pages to complete this module</p>
      )}
    </div>
  );
}

/* ---------- Module sidebar (course position) ---------- */
function ModuleRail({ course, currentIndex, doneIds, onJump }) {
  return (
    <div className="space-y-1.5">
      <div className="text-[12px] font-bold text-muted uppercase tracking-wider mb-3 px-1">Course modules</div>
      {course.modules.map((m, i) => {
        const meta = MODULE_META[m.type];
        const completed = doneIds.includes(m.id);
        const current = i === currentIndex;
        return (
          <button
            key={m.id}
            onClick={() => onJump(i)}
            className={`w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all ${current ? "bg-navy text-white shadow-soft" : "hover:bg-ink/5"}`}
          >
            <div className={`w-7 h-7 rounded-lg grid place-items-center shrink-0 ${current ? "bg-white/15 text-white" : completed ? "bg-success/15 text-success" : "bg-ink/6 text-muted"}`}>
              <Icon name={completed ? "Check" : meta.icon} size={15} stroke={2.2} />
            </div>
            <div className="min-w-0 flex-1">
              <div className={`text-[13.5px] font-semibold truncate ${current ? "text-white" : "text-ink"}`}>{m.title}</div>
              <div className={`text-[11px] ${current ? "text-white/70" : "text-muted"}`}>{meta.label} · {m.duration}</div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Content Viewer shell ---------- */
function ContentViewer({ course, moduleIndex, nav, courseState }) {
  const m = course.modules[moduleIndex];
  const doneIds = (courseState[course.id] && courseState[course.id].done) || [];
  const total = course.modules.length;
  const isLast = moduleIndex === total - 1;
  const [readDone, setReadDone] = useState(m.type !== "reading");

  // reset read gate when module changes
  useEffect(() => { setReadDone(m.type !== "reading"); }, [moduleIndex]);

  const completeAndContinue = () => {
    nav.markComplete(course.id, m.id);
    if (isLast) {
      nav.openCompletion(course.id);
    } else {
      nav.openModule(course.id, moduleIndex + 1);
    }
  };

  // Quiz renders its own full flow
  if (m.type === "quiz") {
    return <QuizModule course={course} module={m} moduleIndex={moduleIndex} nav={nav} courseState={courseState} />;
  }

  return (
    <div className="max-w-[1180px] mx-auto px-6 py-6">
      {/* sub header */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => nav.openCourse(course.id)} className="w-10 h-10 rounded-xl border border-line bg-white grid place-items-center text-muted hover:text-ink hover:border-navy/25 transition-colors shrink-0">
          <Icon name="X" size={19} />
        </button>
        <div className="min-w-0 flex-1">
          <div className="text-[12px] font-semibold text-teal">{course.title}</div>
          <div className="text-[15px] font-bold text-ink truncate">Module {moduleIndex + 1} of {total} · {m.title}</div>
        </div>
        {/* segmented progress */}
        <div className="hidden sm:flex items-center gap-1.5">
          {course.modules.map((mm, i) => (
            <div key={i} className={`h-2 rounded-full transition-all duration-500 ${i === moduleIndex ? "w-9 bg-teal" : doneIds.includes(mm.id) ? "w-2 bg-success" : "w-2 bg-ink/15"}`} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
        {/* main */}
        <div key={moduleIndex} className="anim-rise min-w-0">
          {m.type === "video" && (
            <div>
              <VideoPlayer module={m} hue={course.hue} imgKey={course.img} />
              <div className="mt-6">
                <Tag tone="teal" icon="Video" className="mb-3">Video lesson · {m.duration}</Tag>
                <h1 className="text-[24px] font-bold text-ink tracking-tight leading-tight">{m.title}</h1>
                <p className="text-[15.5px] text-ink/70 leading-relaxed mt-3 max-w-[680px]">{m.summary}</p>
              </div>
            </div>
          )}
          {m.type === "reading" && (
            <ReadingModule module={m} onReachedEnd={() => setReadDone(true)} />
          )}

          {/* action bar */}
          <div className="flex items-center justify-between gap-4 mt-8 pt-6 border-t border-line">
            <button
              onClick={() => moduleIndex > 0 && nav.openModule(course.id, moduleIndex - 1)}
              disabled={moduleIndex === 0}
              className={`inline-flex items-center gap-2 text-[14px] font-semibold transition-colors ${moduleIndex === 0 ? "text-ink/25 cursor-not-allowed" : "text-muted hover:text-ink"}`}
            >
              <Icon name="ArrowLeft" size={17} /> Previous
            </button>
            <Button
              variant="primary" size="lg"
              iconRight={isLast ? "Award" : "ArrowRight"}
              onClick={completeAndContinue}
              disabled={!readDone}
              className={!readDone ? "opacity-50 pointer-events-none" : ""}
            >
              {isLast ? "Complete course" : "Mark complete & continue"}
            </Button>
          </div>
        </div>

        {/* rail */}
        <div className="anim-rise hidden lg:block" style={{ animationDelay: "80ms" }}>
          <Card className="p-4 sticky top-6">
            <ModuleRail course={course} currentIndex={moduleIndex} doneIds={doneIds} onJump={(i) => nav.openModule(course.id, i)} />
          </Card>
        </div>
      </div>
    </div>
  );
}

export { ContentViewer, VideoPlayer, ReadingModule, ModuleRail };

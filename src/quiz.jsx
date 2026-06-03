/* ============================================================
   SeaScholar LMS — Quiz flow + Course Completion + Certificate
   ============================================================ */
import React, { useState, useEffect, useMemo } from 'react';
import { Icon, Button, Tag, Card, PhotoCover, ProgressRing, Confetti } from './ui';
import { AGENT } from './data';

/* ---------- QUIZ MODULE ---------- */
function QuizModule({ course, module, moduleIndex, nav, courseState }) {
  const quiz = module.quiz;
  const total = quiz.questions.length;
  const [phase, setPhase] = useState("intro"); // intro | question | results
  const [qi, setQi] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);

  const score = useMemo(() => {
    let c = 0;
    quiz.questions.forEach((q, i) => { if (answers[i] === q.correct) c++; });
    return Math.round((c / total) * 100);
  }, [answers]);
  const correctCount = Math.round((score / 100) * total);
  const passed = score >= quiz.passThreshold;

  const start = () => { setPhase("question"); setQi(0); setAnswers({}); setSelected(null); };
  const choose = (idx) => setSelected(idx);
  const next = () => {
    const na = { ...answers, [qi]: selected };
    setAnswers(na);
    if (qi + 1 < total) { setQi(qi + 1); setSelected(null); }
    else { setPhase("results"); }
  };
  const retry = () => { setPhase("intro"); setAnswers({}); setSelected(null); setQi(0); };
  const finish = () => { nav.markComplete(course.id, module.id); nav.openCompletion(course.id); };

  return (
    <div className="max-w-[1180px] mx-auto px-6 py-6">
      {/* header */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => nav.openCourse(course.id)} className="w-10 h-10 rounded-xl border border-line bg-white grid place-items-center text-muted hover:text-ink hover:border-navy/25 transition-colors shrink-0">
          <Icon name="X" size={19} />
        </button>
        <div className="min-w-0 flex-1">
          <div className="text-[12px] font-semibold text-teal">{course.title}</div>
          <div className="text-[15px] font-bold text-ink truncate">Knowledge check</div>
        </div>
        {phase === "question" && (
          <div className="text-[13px] font-semibold text-muted tabular-nums">Question {qi + 1} of {total}</div>
        )}
      </div>

      <div className="max-w-[720px] mx-auto">
        {phase === "intro" && (
          <div className="anim-rise">
            <Card className="overflow-hidden">
              <div className="relative h-40">
                <PhotoCover imgKey={course.img} hue={course.hue} className="absolute inset-0" icon="ClipboardCheck" overlay="even" />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/95 backdrop-blur grid place-items-center shadow-lift">
                    <Icon name="ClipboardCheck" size={30} className="text-gold" stroke={2} />
                  </div>
                </div>
              </div>
              <div className="p-8 text-center">
                <h1 className="text-[26px] font-bold text-ink tracking-tight">{module.title}</h1>
                <p className="text-muted text-[15px] mt-2 leading-relaxed max-w-[440px] mx-auto">Test your understanding to complete this course. You can retake it anytime.</p>
                <div className="flex items-center justify-center gap-3 mt-6">
                  <div className="px-5 py-3 rounded-xl bg-mist text-center"><div className="text-[22px] font-bold text-ink tabular-nums">{total}</div><div className="text-[12px] text-muted font-medium">Questions</div></div>
                  <div className="px-5 py-3 rounded-xl bg-mist text-center"><div className="text-[22px] font-bold text-ink tabular-nums">{quiz.passThreshold}%</div><div className="text-[12px] text-muted font-medium">To pass</div></div>
                  <div className="px-5 py-3 rounded-xl bg-mist text-center"><div className="text-[22px] font-bold text-ink tabular-nums">{module.duration.split(" ")[0]}</div><div className="text-[12px] text-muted font-medium">Minutes</div></div>
                </div>
                <Button variant="primary" size="lg" iconRight="ArrowRight" className="mt-7" onClick={start}>Start quiz</Button>
              </div>
            </Card>
          </div>
        )}

        {phase === "question" && (
          <QuizQuestion
            key={qi}
            q={quiz.questions[qi]}
            index={qi}
            total={total}
            selected={selected}
            onChoose={choose}
            onNext={next}
            isLast={qi + 1 === total}
          />
        )}

        {phase === "results" && (
          <QuizResults
            score={score}
            passed={passed}
            correctCount={correctCount}
            total={total}
            threshold={quiz.passThreshold}
            questions={quiz.questions}
            answers={answers}
            onRetry={retry}
            onContinue={finish}
          />
        )}
      </div>
    </div>
  );
}

/* ---------- single question ---------- */
function QuizQuestion({ q, index, total, selected, onChoose, onNext, isLast }) {
  const letters = ["A", "B", "C", "D"];
  return (
    <div className="anim-rise">
      {/* progress strip */}
      <div className="flex items-center gap-1.5 mb-6">
        {Array.from({ length: total }).map((_, k) => (
          <div key={k} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${k < index ? "bg-teal" : k === index ? "bg-navy" : "bg-ink/12"}`} />
        ))}
      </div>
      <Card className="p-8">
        <div className="text-[12.5px] font-bold text-teal uppercase tracking-wider mb-3">Question {index + 1}</div>
        <h2 className="text-[22px] font-bold text-ink leading-snug tracking-tight">{q.q}</h2>
        <div className="mt-7 space-y-3">
          {q.options.map((opt, i) => {
            const active = selected === i;
            return (
              <button
                key={i}
                onClick={() => onChoose(i)}
                className={`w-full flex items-center gap-4 text-left rounded-2xl border-2 px-5 py-4 transition-all duration-200 ${active ? "border-teal bg-teal/[0.07] shadow-lift -translate-y-1 scale-[1.015]" : "border-line bg-white hover:border-navy/25 hover:bg-mist hover:-translate-y-0.5"}`}
              >
                <div className={`w-9 h-9 rounded-xl grid place-items-center shrink-0 font-bold text-[14px] transition-all ${active ? "bg-teal text-white scale-105" : "bg-ink/6 text-muted"}`}>
                  {active ? <Icon name="Check" size={18} stroke={3} /> : letters[i]}
                </div>
                <span className={`text-[15.5px] font-medium ${active ? "text-ink" : "text-ink/80"}`}>{opt}</span>
              </button>
            );
          })}
        </div>
      </Card>
      <div className="flex justify-end mt-6">
        <Button
          variant="primary" size="lg"
          iconRight={isLast ? "Flag" : "ArrowRight"}
          onClick={onNext}
          disabled={selected === null}
          className={selected === null ? "opacity-40 pointer-events-none" : ""}
        >
          {isLast ? "Submit answers" : "Next question"}
        </Button>
      </div>
    </div>
  );
}

/* ---------- results ---------- */
function QuizResults({ score, passed, correctCount, total, threshold, questions, answers, onRetry, onContinue }) {
  const [shown, setShown] = useState(0);
  const [reveal, setReveal] = useState(false);
  useEffect(() => {
    let raf; const t0 = performance.now(); const dur = 1100;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setShown(Math.round(eased * score));
      if (p < 1) raf = requestAnimationFrame(tick); else setTimeout(() => setReveal(true), 150);
    };
    raf = requestAnimationFrame(tick);
    // safety net: guarantee the final number + breakdown appear even if rAF is throttled
    const safety = setTimeout(() => { setShown(score); setReveal(true); }, 1400);
    return () => { cancelAnimationFrame(raf); clearTimeout(safety); };
  }, [score]);

  return (
    <div className="anim-rise">
      <Card className="overflow-hidden">
        <div className={`relative px-8 pt-10 pb-8 text-center ${passed ? "bg-gradient-to-b from-success/10 to-transparent" : "bg-gradient-to-b from-warn/10 to-transparent"}`}>
          <div className="relative inline-grid place-items-center mb-2">
            <ProgressRing value={score} size={150} stroke={11} tone={passed ? "teal" : "gold"} showLabel={false} />
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-[42px] font-bold text-ink leading-none tabular-nums">{shown}<span className="text-[20px] text-muted">%</span></div>
              <div className="text-[12px] font-semibold text-muted mt-1">{correctCount}/{total} correct</div>
            </div>
          </div>
          <div className="mt-3">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-[15px] ${passed ? "bg-success/15 text-[#2c7d57]" : "bg-warn/15 text-[#b85733]"}`}>
              <Icon name={passed ? "BadgeCheck" : "RefreshCw"} size={19} stroke={2.2} />
              {passed ? "You passed!" : "Almost there"}
            </div>
            <p className="text-muted text-[14.5px] mt-3 max-w-[420px] mx-auto leading-relaxed">
              {passed
                ? `Excellent work — you scored above the ${threshold}% pass mark. Your certificate is ready.`
                : `You need ${threshold}% to pass. Review the answers below and try again — you've got this.`}
            </p>
          </div>
        </div>

        {/* breakdown */}
        <div className={`px-6 pb-6 transition-all duration-500 ${reveal ? "opacity-100" : "opacity-0"}`}>
          <div className="text-[12px] font-bold text-muted uppercase tracking-wider mb-3 px-2">Answer breakdown</div>
          <div className="space-y-2">
            {questions.map((q, i) => {
              const right = answers[i] === q.correct;
              return (
                <div key={i} className="flex gap-3 rounded-xl border border-line p-3.5">
                  <div className={`w-7 h-7 rounded-lg grid place-items-center shrink-0 ${right ? "bg-success/15 text-success" : "bg-warn/15 text-warn"}`}>
                    <Icon name={right ? "Check" : "X"} size={16} stroke={2.6} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-ink leading-snug">{q.q}</div>
                    {!right && <div className="text-[13px] text-muted mt-1 leading-relaxed"><span className="font-semibold text-success">Correct:</span> {q.options[q.correct]}</div>}
                    <div className="text-[13px] text-ink/60 mt-1 leading-relaxed">{q.explain}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      <div className="flex items-center justify-center gap-3 mt-6">
        <Button variant="outline" size="lg" icon="RotateCcw" onClick={onRetry}>Retry quiz</Button>
        <Button
          variant={passed ? "primary" : "subtle"} size="lg"
          iconRight={passed ? "Award" : undefined}
          onClick={onContinue}
          disabled={!passed}
          className={!passed ? "opacity-40 pointer-events-none" : ""}
        >
          {passed ? "Claim your certificate" : "Pass to continue"}
        </Button>
      </div>
    </div>
  );
}

/* ---------- COURSE COMPLETION + CERTIFICATE ---------- */
function CourseCompletion({ course, nav }) {
  const [dl, setDl] = useState("idle");
  const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const certId = "SS-" + course.id.slice(0, 3).toUpperCase() + "-2026-" + (1000 + course.title.length * 7);

  const download = () => {
    setDl("working");
    setTimeout(() => setDl("done"), 1400);
    setTimeout(() => setDl("idle"), 3600);
  };

  return (
    <div className="relative min-h-[calc(100vh-64px)] overflow-hidden">
      <Confetti run={true} />
      <div className="relative max-w-[820px] mx-auto px-6 py-12 text-center">
        <div className="anim-rise">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-success/12 text-[#2c7d57] font-bold text-[13px] mb-5">
            <Icon name="PartyPopper" size={16} /> Course complete
          </div>
          <h1 className="text-[36px] font-bold text-ink tracking-tight leading-tight">Congratulations, {AGENT.firstName}!</h1>
          <p className="text-muted text-[16px] mt-3 max-w-[520px] mx-auto leading-relaxed">
            You've completed <span className="text-ink font-semibold">{course.title}</span> and earned <span className="text-ink font-semibold">+250 XP</span>. Here's your certificate.
          </p>
        </div>

        {/* Certificate */}
        <div className="mt-9 anim-rise" style={{ animationDelay: "150ms" }}>
          <Certificate course={course} date={today} certId={certId} />
        </div>

        <div className="flex items-center justify-center gap-3 mt-8 anim-rise" style={{ animationDelay: "260ms" }}>
          <Button variant="gold" size="lg" icon={dl === "done" ? "Check" : dl === "working" ? "Loader" : "Download"} onClick={download}>
            {dl === "done" ? "Downloaded" : dl === "working" ? "Preparing…" : "Download certificate"}
          </Button>
          <Button variant="outline" size="lg" icon="Home" onClick={nav.backToDashboard}>Back to dashboard</Button>
        </div>
        <div className="mt-4">
          <button onClick={() => nav.openCourse(course.id)} className="text-[13.5px] font-semibold text-muted hover:text-ink">Review course content →</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- The certificate artifact ---------- */
function Certificate({ course, date, certId }) {
  return (
    <div className="relative mx-auto max-w-[680px] rounded-2xl shadow-lift overflow-hidden" style={{ background: "linear-gradient(180deg,#ffffff,#fcfdfe)" }}>
      {/* navy frame */}
      <div className="absolute inset-0 rounded-2xl border-[6px] border-navy/90 pointer-events-none" />
      <div className="absolute inset-[14px] rounded-xl border border-gold/40 pointer-events-none" />
      {/* corner flourishes */}
      {[["top-4 left-4", ""], ["top-4 right-4", "rotate-90"], ["bottom-4 right-4", "rotate-180"], ["bottom-4 left-4", "-rotate-90"]].map(([pos, rot], i) => (
        <div key={i} className={`absolute ${pos} text-gold/60 ${rot}`}>
          <Icon name="Anchor" size={18} stroke={1.6} />
        </div>
      ))}

      <div className="px-12 py-11">
        {/* brand */}
        <div className="flex items-center justify-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg grid place-items-center text-white" style={{ background: "linear-gradient(135deg,#0B3D5C,#2EA6A6)" }}>
            <Icon name="ShipWheel" size={16} />
          </div>
          <span className="font-bold text-navy tracking-tight text-[15px]">SeaScholar</span>
        </div>
        <div className="text-[11px] font-bold text-gold uppercase tracking-[0.25em] mt-4">Certificate of Completion</div>

        <p className="text-muted text-[13.5px] mt-6">This certifies that</p>
        <div className="cert-name text-[40px] text-navy leading-tight mt-1">{AGENT.name}</div>
        <div className="w-40 h-px bg-gold/50 mx-auto mt-2 mb-5" />
        <p className="text-muted text-[13.5px]">has successfully completed the course</p>
        <h2 className="text-[22px] font-bold text-ink tracking-tight mt-1.5 max-w-[440px] mx-auto leading-snug">{course.title}</h2>

        {/* seal */}
        <div className="my-7 grid place-items-center">
          <div className="relative w-20 h-20">
            <div className="absolute inset-0 rounded-full" style={{ background: "linear-gradient(135deg,#E0A458,#d98a3a)" }} />
            <div className="absolute inset-[3px] rounded-full border-2 border-dashed border-white/50" />
            <div className="absolute inset-0 grid place-items-center text-white">
              <Icon name="Award" size={34} stroke={1.8} />
            </div>
          </div>
        </div>

        <div className="flex items-end justify-between mt-8 px-2">
          <div className="text-center">
            <div className="cert-name text-[20px] text-ink leading-none">A. Castellano</div>
            <div className="w-32 h-px bg-ink/20 my-1.5" />
            <div className="text-[11px] text-muted font-medium">Director of Training</div>
          </div>
          <div className="text-center">
            <div className="text-[13px] font-semibold text-ink">{date}</div>
            <div className="w-32 h-px bg-ink/20 my-1.5" />
            <div className="text-[11px] text-muted font-medium">Date of completion</div>
          </div>
        </div>
        <div className="text-[10.5px] text-muted/70 mt-6 tracking-wide">Certificate ID · {certId}</div>
      </div>
    </div>
  );
}

export { QuizModule, QuizQuestion, QuizResults, CourseCompletion, Certificate };

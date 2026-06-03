/* ============================================================
   SeaScholar LMS — Scenario Practice (personas → builder → feedback)
   ============================================================ */
import React, { useState, useEffect, useMemo } from 'react';
import { Icon, Button, Tag, Card, PhotoCover, PageHead, ProgressRing, Avatar } from './ui';
import { SCENARIOS } from './data';

function ComingSoonBadge({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-bold tracking-tight bg-gradient-to-r from-navy to-teal text-white shadow-soft ${className}`}>
      <Icon name="Sparkles" size={13} /> AI-powered persona feedback · Coming Soon
    </span>
  );
}

const DIFF_TONE = { Starter: "teal", Core: "navy", Advanced: "gold" };

/* ---------- LANDING ---------- */
function ScenarioPractice({ nav }) {
  return (
    <div className="max-w-[1200px] mx-auto px-8 py-9 page-pad">
      <PageHead
        eyebrow={<React.Fragment><Icon name="Compass" size={15} /> Apply your judgement</React.Fragment>}
        title="Scenario Practice"
        subtitle="Build a custom travel plan for a sample client. It's not about recalling facts — it's about reading the brief and matching the right sailing, cabin and add-ons."
        right={<ComingSoonBadge />}
        className="mb-8 anim-rise"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SCENARIOS.map((s, i) => (
          <div key={s.id} className="anim-rise" style={{ animationDelay: `${i * 80}ms` }}>
            <Card hover className="overflow-hidden cursor-pointer flex flex-col h-full" onClick={() => nav.playScenario(s.id)}>
              <div className="relative h-48">
                <PhotoCover imgKey={s.img} hue={s.hue} className="absolute inset-0" overlay="bottom" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <Tag tone={DIFF_TONE[s.difficulty]} className="!bg-white/92 backdrop-blur">{s.difficulty}</Tag>
                  <Tag tone="neutral" className="!bg-white/92 backdrop-blur !text-ink">{s.type}</Tag>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="text-white/85 text-[12px] font-semibold" style={{ textShadow: "0 1px 8px rgba(0,0,0,.5)" }}>{s.group}</div>
                  <div className="text-white font-bold text-[20px] tracking-tight leading-tight" style={{ textShadow: "0 1px 12px rgba(0,0,0,.5)" }}>{s.title}</div>
                </div>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-[12.5px] text-muted font-medium mb-3">
                  <Avatar initials={s.name.split(" ").map((n) => n[0]).slice(0, 2).join("")} size={26} />
                  <span className="font-semibold text-ink">{s.name}</span>
                  <span className="text-ink/25">·</span>
                  <span>{typeof s.age === "number" ? `${s.age}` : s.age}</span>
                </div>
                <p className="text-[13.5px] text-ink/70 leading-relaxed line-clamp-3 flex-1 italic">{s.request}</p>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-line">
                  <span className="text-[12px] text-muted font-medium">Budget · <span className="text-ink font-semibold">{s.budget}</span></span>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-teal">Build a plan <Icon name="ArrowRight" size={15} stroke={2.4} /></span>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- BUILDER ---------- */
function ScenarioPlay({ scenario, nav }) {
  const [choices, setChoices] = useState({});
  const allAnswered = scenario.steps.every((st) => choices[st.id]);
  const pick = (stepId, optId) => setChoices((c) => ({ ...c, [stepId]: optId }));

  return (
    <div className="max-w-[1120px] mx-auto px-8 py-8 page-pad">
      <div className="flex items-center justify-between mb-6">
        <button onClick={nav.backToScenarios} className="inline-flex items-center gap-2 text-[14px] font-semibold text-muted hover:text-ink transition-colors">
          <Icon name="ArrowLeft" size={17} /> All scenarios
        </button>
        <ComingSoonBadge />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8">
        {/* persona panel */}
        <div className="anim-rise">
          <div className="sticky top-6">
            <Card className="overflow-hidden">
              <div className="relative h-44">
                <PhotoCover imgKey={scenario.img} hue={scenario.hue} className="absolute inset-0" overlay="bottom" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <Tag tone={DIFF_TONE[scenario.difficulty]} className="!bg-white/92 backdrop-blur mb-2">{scenario.title}</Tag>
                  <div className="text-white font-bold text-[19px] tracking-tight" style={{ textShadow: "0 1px 12px rgba(0,0,0,.5)" }}>{scenario.name}</div>
                </div>
              </div>
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div><div className="text-[11px] text-muted font-semibold uppercase tracking-wide">Age</div><div className="text-[14px] font-semibold text-ink mt-0.5">{scenario.age}</div></div>
                  <div><div className="text-[11px] text-muted font-semibold uppercase tracking-wide">Group</div><div className="text-[14px] font-semibold text-ink mt-0.5">{scenario.group}</div></div>
                </div>
                <div><div className="text-[11px] text-muted font-semibold uppercase tracking-wide">Budget</div><div className="text-[14px] font-semibold text-ink mt-0.5">{scenario.budget}</div></div>
                <div>
                  <div className="text-[11px] text-muted font-semibold uppercase tracking-wide mb-1.5">Interests</div>
                  <div className="flex flex-wrap gap-1.5">{scenario.interests.map((it) => <span key={it} className="text-[11.5px] font-semibold text-navy bg-navy/[0.06] rounded-md px-2 py-1">{it}</span>)}</div>
                </div>
                <div className="rounded-xl bg-mist border border-line p-4">
                  <div className="text-[11px] text-muted font-semibold uppercase tracking-wide mb-1.5 flex items-center gap-1.5"><Icon name="Quote" size={13} className="text-teal" /> Their request</div>
                  <p className="text-[13.5px] text-ink/80 leading-relaxed italic">{scenario.request}</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* builder */}
        <div className="anim-rise" style={{ animationDelay: "80ms" }}>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-[20px] font-bold text-ink tracking-tight">Build their itinerary</h2>
          </div>
          <p className="text-muted text-[14px] mb-6">Make a call at each step. Choose what best fits {scenario.name.split(" ")[0]}'s brief.</p>

          <div className="space-y-6">
            {scenario.steps.map((st, si) => (
              <div key={st.id}>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-7 h-7 rounded-lg bg-navy/8 text-navy grid place-items-center"><Icon name={st.icon} size={16} stroke={2.1} /></div>
                  <h3 className="text-[15px] font-bold text-ink">Step {si + 1} · {st.label}</h3>
                  {choices[st.id] && <Icon name="CircleCheck" size={18} className="text-success ml-auto" />}
                </div>
                <div className="space-y-2.5">
                  {st.options.map((opt) => {
                    const active = choices[st.id] === opt.id;
                    return (
                      <button key={opt.id} onClick={() => pick(st.id, opt.id)}
                        className={`w-full flex items-center gap-4 text-left rounded-2xl border-2 px-4 py-3.5 transition-all duration-200 ${active ? "border-teal bg-teal/[0.06] shadow-soft" : "border-line bg-white hover:border-navy/25 hover:bg-mist"}`}>
                        <div className={`w-6 h-6 rounded-full grid place-items-center shrink-0 transition-all ${active ? "bg-teal text-white" : "border-2 border-ink/15"}`}>
                          {active && <Icon name="Check" size={14} stroke={3} />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className={`text-[14.5px] font-semibold ${active ? "text-ink" : "text-ink/85"}`}>{opt.label}</div>
                          <div className="text-[12.5px] text-muted mt-0.5">{opt.note}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4 mt-8 pt-6 border-t border-line">
            <span className="text-[13px] text-muted font-medium">{Object.keys(choices).length} of {scenario.steps.length} steps decided</span>
            <Button variant="primary" size="lg" iconRight="Sparkles" disabled={!allAnswered}
              className={!allAnswered ? "opacity-40 pointer-events-none" : ""}
              onClick={() => nav.scenarioResult(scenario.id, choices)}>
              Assemble plan & get feedback
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- RESULT ---------- */
function ScenarioResult({ scenario, choices, nav }) {
  choices = choices || {};
  // score: start high if all "good" picks; subtract for non-good / bad
  const { score, picks } = useMemo(() => {
    let s = scenario.feedback.base;
    const picks = scenario.steps.map((st) => {
      const opt = st.options.find((o) => o.id === choices[st.id]) || st.options[0];
      if (!opt.good && opt.bad) s -= 16;
      else if (!opt.good) s -= 8;
      return { step: st, opt };
    });
    return { score: Math.max(38, Math.min(96, s)), picks };
  }, [scenario, choices]);

  const passed = score >= 70;
  const [shown, setShown] = useState(0);
  useEffect(() => {
    let raf; const t0 = performance.now(); const dur = 1100;
    const tick = (t) => { const p = Math.min(1, (t - t0) / dur); setShown(Math.round((1 - Math.pow(1 - p, 3)) * score)); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    const safety = setTimeout(() => setShown(score), 1300);
    return () => { cancelAnimationFrame(raf); clearTimeout(safety); };
  }, [score]);

  return (
    <div className="max-w-[920px] mx-auto px-8 py-9 page-pad">
      <div className="flex items-center justify-between mb-6">
        <button onClick={nav.backToScenarios} className="inline-flex items-center gap-2 text-[14px] font-semibold text-muted hover:text-ink transition-colors">
          <Icon name="ArrowLeft" size={17} /> All scenarios
        </button>
        <ComingSoonBadge />
      </div>

      <div className="anim-rise">
        <div className="text-center mb-7">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal/12 text-[#1d7878] font-bold text-[13px] mb-3"><Icon name="ClipboardCheck" size={16} /> Plan assembled for {scenario.name}</div>
          <h1 className="text-[28px] font-bold text-ink tracking-tight">Here's how your plan scored</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-7">
        {/* plan summary */}
        <div className="anim-rise" style={{ animationDelay: "80ms" }}>
          <Card className="p-6">
            <h3 className="text-[15px] font-bold text-ink mb-4 flex items-center gap-2"><Icon name="ListChecks" size={17} className="text-teal" /> Your assembled plan</h3>
            <div className="space-y-3">
              {picks.map(({ step, opt }) => (
                <div key={step.id} className="flex items-start gap-3.5 rounded-xl border border-line p-3.5">
                  <div className="w-9 h-9 rounded-lg bg-navy/8 text-navy grid place-items-center shrink-0"><Icon name={step.icon} size={17} /></div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] text-muted font-semibold uppercase tracking-wide">{step.label}</div>
                    <div className="text-[14.5px] font-semibold text-ink mt-0.5">{opt.label}</div>
                  </div>
                  {opt.good
                    ? <Tag tone="success" icon="Check">Strong fit</Tag>
                    : opt.bad ? <Tag tone="warn" icon="TriangleAlert">Reconsider</Tag> : <Tag tone="neutral">OK</Tag>}
                </div>
              ))}
            </div>
          </Card>

          {/* feedback */}
          <Card className="p-6 mt-6">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-[15px] font-bold text-ink flex items-center gap-2"><Icon name="MessageSquareQuote" size={17} className="text-teal" /> Persona feedback</h3>
              <span className="text-[10.5px] font-bold text-muted bg-ink/5 rounded-md px-2 py-0.5 ml-1">SAMPLE</span>
            </div>
            <p className="text-[12.5px] text-muted mb-4">Written guidance for this brief. Soon, {scenario.name.split(" ")[0]} will respond to your plan live.</p>
            <ul className="space-y-3.5">
              {scenario.feedback.tips.map((t, i) => (
                <li key={i} className="flex gap-3 text-[14px] text-ink/80 leading-relaxed">
                  <div className="w-6 h-6 rounded-lg bg-teal/12 text-teal grid place-items-center shrink-0 mt-0.5"><Icon name={i === scenario.feedback.tips.length - 1 ? "TrendingUp" : "Check"} size={14} stroke={2.4} /></div>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* score */}
        <div className="anim-rise" style={{ animationDelay: "140ms" }}>
          <div className="sticky top-6 space-y-5">
            <Card className={`p-7 text-center ${passed ? "bg-gradient-to-b from-success/10 to-transparent" : "bg-gradient-to-b from-gold/10 to-transparent"}`}>
              <div className="relative inline-grid place-items-center">
                <ProgressRing value={score} size={150} stroke={11} tone={passed ? "teal" : "gold"} showLabel={false} />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="text-[42px] font-bold text-ink leading-none tabular-nums">{shown}</div>
                  <div className="text-[11px] font-semibold text-muted mt-1">plan score</div>
                </div>
              </div>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-[15px] mt-4 ${passed ? "bg-success/15 text-[#2c7d57]" : "bg-gold/15 text-[#9a6a1f]"}`}>
                <Icon name={passed ? "BadgeCheck" : "Lightbulb"} size={18} /> {scenario.feedback.verdict}
              </div>
            </Card>
            <Button variant="primary" size="lg" icon="RotateCcw" className="w-full" onClick={() => nav.playScenario(scenario.id)}>Try this scenario again</Button>
            <Button variant="outline" size="md" icon="Users" className="w-full" onClick={nav.backToScenarios}>Try another persona</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export { ScenarioPractice, ScenarioPlay, ScenarioResult };

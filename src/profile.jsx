/* ============================================================
   SeaScholar LMS — Profile (info + achievements)
   ============================================================ */
import React from 'react';
import { Icon, Button, Tag, Card, PhotoCover, ProgressBar, StatTile, Avatar } from './ui';
import { AGENT, COURSES, BADGES, EARNED_CERTIFICATES } from './data';
import { courseProgress } from './learn';

function Profile({ nav, courseState }) {
  const completed = COURSES.filter((c) => courseProgress(c, courseState) === 100).length;
  const xpPct = Math.round((AGENT.xp / AGENT.nextLevelXp) * 100);

  const stats = [
    { icon: "Flame", v: AGENT.streak, l: "Day streak", tone: "gold" },
    { icon: "Sparkles", v: AGENT.xp.toLocaleString(), l: "XP earned", tone: "teal" },
    { icon: "Award", v: EARNED_CERTIFICATES.length, l: "Certificates", tone: "gold" },
    { icon: "Target", v: "91%", l: "Avg. quiz score", tone: "success" },
  ];

  return (
    <div className="max-w-[1120px] mx-auto px-8 py-9 page-pad">
      {/* header */}
      <Card className="overflow-hidden mb-7 anim-rise">
        <div className="relative h-32">
          <PhotoCover imgKey="shipOcean" hue={200} className="absolute inset-0" overlay="even" />
        </div>
        <div className="px-7 pb-7">
          <div className="flex flex-col sm:flex-row sm:items-end gap-5">
            <div className="-mt-12 rounded-3xl ring-4 ring-white shadow-lift self-start">
              <Avatar initials={AGENT.initials} size={96} className="!rounded-3xl text-[34px]" />
            </div>
            <div className="flex-1 sm:pb-1 min-w-0">
              <h1 className="text-[26px] font-bold text-ink tracking-tight leading-none">{AGENT.name}</h1>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-[13.5px] text-muted">
                <span className="flex items-center gap-1.5"><Icon name="Briefcase" size={14} />{AGENT.role}</span>
                <span className="flex items-center gap-1.5"><Icon name="Building2" size={14} />{AGENT.agency}</span>
                <span className="flex items-center gap-1.5"><Icon name="MapPin" size={14} />{AGENT.location}</span>
                <span className="flex items-center gap-1.5"><Icon name="CalendarDays" size={14} />Joined {AGENT.joined}</span>
              </div>
            </div>
            <div className="flex gap-2.5 sm:pb-1">
              <Tag tone="teal" icon="ShieldCheck">{AGENT.rank}</Tag>
              <Button variant="outline" size="sm" icon="Settings">Edit profile</Button>
            </div>
          </div>

          {/* level progress */}
          <div className="mt-6 rounded-2xl bg-mist border border-line p-5">
            <div className="flex items-center justify-between mb-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl grid place-items-center text-white font-bold text-[14px]" style={{ background: "linear-gradient(135deg,#0B3D5C,#2EA6A6)" }}>{AGENT.level}</div>
                <div>
                  <div className="text-[14px] font-bold text-ink leading-none">Level {AGENT.level} · Cruise Specialist</div>
                  <div className="text-[12px] text-muted mt-1">{(AGENT.nextLevelXp - AGENT.xp).toLocaleString()} XP to Level {AGENT.level + 1}</div>
                </div>
              </div>
              <div className="text-[13px] font-semibold text-ink tabular-nums">{AGENT.xp.toLocaleString()} / {AGENT.nextLevelXp.toLocaleString()} XP</div>
            </div>
            <ProgressBar value={xpPct} tone="navy" height={9} />
          </div>
        </div>
      </Card>

      {/* stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-9 anim-rise" style={{ animationDelay: "60ms" }}>
        {stats.map((s) => <StatTile key={s.l} icon={s.icon} value={s.v} label={s.l} tone={s.tone} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-7">
        {/* certificates */}
        <div className="anim-rise" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[18px] font-bold text-ink tracking-tight flex items-center gap-2"><Icon name="Award" size={19} className="text-[#b07d2c]" /> Certificates earned</h2>
            <span className="text-[13px] text-muted font-medium">{EARNED_CERTIFICATES.length} of {COURSES.length}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {EARNED_CERTIFICATES.map((cert) => {
              const c = COURSES.find((x) => x.id === cert.courseId);
              return (
                <Card key={cert.courseId} hover className="overflow-hidden cursor-pointer" onClick={() => c && nav.openCompletion(cert.courseId)}>
                  <div className="relative h-28">
                    <PhotoCover imgKey={cert.img} hue={c ? c.hue : 196} className="absolute inset-0" overlay="bottom" />
                    <div className="absolute top-3 right-3 w-9 h-9 rounded-full grid place-items-center text-white shadow-soft" style={{ background: "linear-gradient(135deg,#E0A458,#d98a3a)" }}><Icon name="Award" size={18} /></div>
                    <div className="absolute bottom-3 left-4 text-[10.5px] font-bold text-white/90 uppercase tracking-[0.18em]" style={{ textShadow: "0 1px 8px rgba(0,0,0,.5)" }}>Certificate</div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-ink text-[14.5px] leading-snug">{cert.title}</h3>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-[12px] text-muted">{cert.date}</span>
                      <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-teal">View <Icon name="ArrowRight" size={14} stroke={2.4} /></span>
                    </div>
                  </div>
                </Card>
              );
            })}
            {/* next-up placeholder */}
            <Card className="overflow-hidden border-dashed flex flex-col items-center justify-center text-center p-6 min-h-[180px]">
              <div className="w-12 h-12 rounded-2xl bg-ink/5 text-ink/30 grid place-items-center mb-3"><Icon name="Lock" size={22} /></div>
              <div className="font-bold text-ink/70 text-[14px]">One more to go</div>
              <p className="text-[12.5px] text-muted mt-1 leading-relaxed">Finish the learning path to earn your Cruise Specialist credential.</p>
              <Button variant="subtle" size="sm" className="mt-4" iconRight="ArrowRight" onClick={() => nav.go("dashboard")}>Resume path</Button>
            </Card>
          </div>
        </div>

        {/* badges */}
        <div className="anim-rise" style={{ animationDelay: "140ms" }}>
          <h2 className="text-[18px] font-bold text-ink tracking-tight mb-4 flex items-center gap-2"><Icon name="Medal" size={19} className="text-teal" /> Badges</h2>
          <Card className="p-6">
            <div className="grid grid-cols-3 gap-4">
              {BADGES.map((b) => (
                <div key={b.id} className="group flex flex-col items-center text-center" title={b.desc}>
                  <div className={`w-full aspect-square rounded-2xl grid place-items-center transition-all ${b.earned ? "bg-gradient-to-br from-gold/20 to-teal/15 text-[#b07d2c] group-hover:-translate-y-0.5" : "bg-ink/[0.04] text-ink/20"}`}>
                    <Icon name={b.icon} size={26} stroke={1.9} />
                  </div>
                  <div className={`text-[11.5px] font-bold mt-2 leading-tight ${b.earned ? "text-ink" : "text-ink/35"}`}>{b.label}</div>
                  <div className={`text-[10.5px] mt-0.5 leading-tight ${b.earned ? "text-muted" : "text-ink/25"}`}>{b.earned ? "Earned" : "Locked"}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-5 border-t border-line flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal/12 text-teal grid place-items-center shrink-0"><Icon name="Flame" size={20} /></div>
              <div className="flex-1">
                <div className="text-[13.5px] font-bold text-ink">{AGENT.streak}-day learning streak</div>
                <div className="text-[12px] text-muted">Keep it alive — learn something today to reach 8 days.</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export { Profile };

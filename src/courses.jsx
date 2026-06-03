/* ============================================================
   SeaScholar LMS — My Courses (filterable catalog)
   ============================================================ */
import React, { useState } from 'react';
import { Icon, Button, Tag, Card, PageHead, SearchInput, FilterChip } from './ui';
import { COURSES } from './data';
import { CourseCard, courseProgress } from './learn';

function MyCourses({ nav, courseState }) {
  const [topic, setTopic] = useState("All");
  const [level, setLevel] = useState("All");
  const [q, setQ] = useState("");

  const topics = ["All", ...Array.from(new Set(COURSES.map((c) => c.topic)))];
  const levels = ["All", "Beginner", "Intermediate"];

  const filtered = COURSES.filter((c) => {
    if (topic !== "All" && c.topic !== topic) return false;
    if (level !== "All" && c.level !== level) return false;
    if (q && !(`${c.title} ${c.description}`.toLowerCase().includes(q.toLowerCase()))) return false;
    return true;
  });

  const enrolled = COURSES.filter((c) => courseProgress(c, courseState) > 0).length;

  return (
    <div className="max-w-[1200px] mx-auto px-8 py-9 page-pad">
      <PageHead
        eyebrow={<React.Fragment><Icon name="GraduationCap" size={15} /> Catalog</React.Fragment>}
        title="My Courses"
        subtitle="Your full cruise-sales curriculum. Filter by focus and level to find your next module."
        right={<div className="flex items-center gap-2 text-[13px] text-muted font-medium"><span className="text-ink font-bold">{enrolled}</span> enrolled · <span className="text-ink font-bold">{COURSES.length}</span> total</div>}
        className="mb-7 anim-rise"
      />

      {/* filters */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-7 anim-rise" style={{ animationDelay: "60ms" }}>
        <SearchInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses…" className="lg:w-72" />
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[12px] font-bold text-muted uppercase tracking-wider mr-1">Focus</span>
          {topics.map((t) => <FilterChip key={t} active={topic === t} onClick={() => setTopic(t)}>{t}</FilterChip>)}
        </div>
        <div className="flex items-center gap-2 flex-wrap lg:ml-auto">
          <span className="text-[12px] font-bold text-muted uppercase tracking-wider mr-1">Level</span>
          {levels.map((l) => <FilterChip key={l} active={level === l} onClick={() => setLevel(l)}>{l}</FilterChip>)}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card className="p-16 text-center anim-rise">
          <div className="w-14 h-14 rounded-2xl bg-ink/5 text-muted grid place-items-center mx-auto mb-4"><Icon name="SearchX" size={26} /></div>
          <div className="font-bold text-ink text-[16px]">No courses match those filters</div>
          <p className="text-muted text-[14px] mt-1">Try clearing the search or switching focus.</p>
          <Button variant="outline" size="sm" className="mt-5" icon="RotateCcw" onClick={() => { setTopic("All"); setLevel("All"); setQ(""); }}>Reset filters</Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c, i) => {
            const p = courseProgress(c, courseState);
            return (
              <div key={c.id} className="anim-rise" style={{ animationDelay: `${i * 60}ms` }}>
                <CourseCard course={c} progress={p} onClick={() => nav.openCourse(c.id)} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export { MyCourses };

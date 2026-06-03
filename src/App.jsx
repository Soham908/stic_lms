/* ============================================================
   SeaScholar LMS — App shell, LEFT SIDEBAR nav, routing
   ============================================================ */
import React, { useState, useMemo } from 'react';
import { Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';
import { Dashboard, CourseDetail } from './learn';
import { MyCourses } from './courses';
import { ContentViewer } from './viewer';
import { CourseCompletion } from './quiz';
import { CruisePackages, PackageDetail } from './packages';
import { ScenarioPractice, ScenarioPlay, ScenarioResult } from './scenario';
import { ResourceLibrary } from './library';
import { Profile } from './profile';
import { ManageCourses, AddCourse, EditCourse, AgentsScreen, AnalyticsScreen } from './admin';
import { CreativeStudio } from './studio';
import { TweaksHost } from './tweaks';
import { Icon, Avatar, TweakCtx } from './ui';
import { AGENT, COURSES, CRUISE_PACKAGES, SCENARIOS } from './data';

const NAV_AGENT = [
  { id: "dashboard", label: "Dashboard",        icon: "LayoutDashboard" },
  { id: "courses",   label: "My Courses",        icon: "GraduationCap"   },
  { id: "packages",  label: "Cruise Packages",   icon: "Ship"            },
  { id: "scenario",  label: "Scenario Practice", icon: "Compass"         },
  { id: "library",   label: "Resource Library",  icon: "BookMarked"      },
  { id: "profile",   label: "Profile",           icon: "UserRound"       },
];
const NAV_ADMIN = [
  { id: "manage",    label: "Manage Courses",  icon: "LibraryBig"  },
  { id: "agents",    label: "Agents",          icon: "Users"       },
  { id: "studio",    label: "Creative Studio", icon: "Sparkles"    },
  { id: "analytics", label: "Analytics",       icon: "ChartColumn" },
];

const TAB_PATH = {
  dashboard:  "/",
  courses:    "/courses",
  packages:   "/packages",
  scenario:   "/scenario",
  library:    "/library",
  profile:    "/profile",
  manage:     "/manage",
  "manage-add": "/manage/add",
  agents:     "/agents",
  studio:     "/studio",
  analytics:  "/analytics",
};

function getActiveTab(pathname) {
  const seg = pathname.split("/")[1];
  const map = {
    "": "dashboard", courses: "courses", packages: "packages",
    scenario: "scenario", library: "library", profile: "profile",
    manage: "manage", agents: "agents", studio: "studio", analytics: "analytics",
  };
  return map[seg] || "dashboard";
}

function NavItem({ item, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`relative w-full flex items-center gap-3 h-10 pl-4 pr-3 rounded-xl text-[14px] font-semibold transition-all duration-200 group ${
        active ? "bg-teal/[0.1] text-navy" : "text-muted hover:text-ink hover:bg-ink/[0.04]"
      }`}
    >
      {active && <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-full bg-teal" />}
      <Icon name={item.icon} size={18} stroke={2.1} className={active ? "text-teal" : "text-muted group-hover:text-ink"} />
      <span className="truncate">{item.label}</span>
    </button>
  );
}

function Sidebar({ tab, onTab }) {
  return (
    <aside className="w-[260px] shrink-0 h-screen sticky top-0 bg-white border-r border-line flex flex-col">
      <button onClick={() => onTab("dashboard")} className="flex items-center gap-2.5 px-5 h-[68px] shrink-0 border-b border-line/70 group">
        <div className="w-9 h-9 rounded-xl grid place-items-center text-white shadow-soft transition-transform group-hover:scale-105" style={{ background: "linear-gradient(135deg,#0B3D5C,#2EA6A6)" }}>
          <Icon name="ShipWheel" size={20} />
        </div>
        <div className="leading-none text-left">
          <div className="font-extrabold text-navy text-[16px] tracking-tight">SeaScholar</div>
          <div className="text-[9.5px] text-muted font-bold tracking-[0.14em] mt-1">CRUISE SALES ACADEMY</div>
        </div>
      </button>

      <nav className="flex-1 overflow-y-auto px-3 py-5">
        <div className="px-3 mb-2 text-[10.5px] font-bold text-muted/70 uppercase tracking-[0.13em]">Agent side</div>
        <div className="space-y-0.5">
          {NAV_AGENT.map((it) => <NavItem key={it.id} item={it} active={tab === it.id} onClick={() => onTab(it.id)} />)}
        </div>
        <div className="px-3 mt-7 mb-2 text-[10.5px] font-bold text-muted/70 uppercase tracking-[0.13em]">Admin side</div>
        <div className="space-y-0.5">
          {NAV_ADMIN.map((it) => <NavItem key={it.id} item={it} active={tab === it.id} onClick={() => onTab(it.id)} />)}
        </div>
      </nav>

      <div className="shrink-0 p-3 border-t border-line/70">
        <button onClick={() => onTab("profile")} className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-ink/[0.04] transition-colors text-left">
          <Avatar initials={AGENT.initials} size={38} />
          <div className="min-w-0 flex-1">
            <div className="text-[13.5px] font-bold text-ink truncate">{AGENT.name}</div>
            <div className="text-[11.5px] text-muted truncate">{AGENT.role}</div>
          </div>
          <Icon name="ChevronsUpDown" size={15} className="text-muted shrink-0" />
        </button>
      </div>
    </aside>
  );
}

/* ---- Route wrappers: pull URL params, look up data, pass as props ---- */
function CourseDetailRoute({ nav, courseState }) {
  const { courseId } = useParams();
  const course = COURSES.find((c) => c.id === courseId);
  return <CourseDetail course={course} nav={nav} courseState={courseState} />;
}
function ContentViewerRoute({ nav, courseState }) {
  const { courseId, moduleIndex } = useParams();
  const course = COURSES.find((c) => c.id === courseId);
  return <ContentViewer course={course} moduleIndex={Number(moduleIndex)} nav={nav} courseState={courseState} />;
}
function CourseCompletionRoute({ nav }) {
  const { courseId } = useParams();
  const course = COURSES.find((c) => c.id === courseId);
  return <CourseCompletion course={course} nav={nav} />;
}
function PackageDetailRoute({ nav }) {
  const { packageId } = useParams();
  const pkg = CRUISE_PACKAGES.find((p) => p.id === packageId);
  return <PackageDetail pkg={pkg} nav={nav} />;
}
function ScenarioPlayRoute({ nav }) {
  const { scenarioId } = useParams();
  const scenario = SCENARIOS.find((s) => s.id === scenarioId);
  return <ScenarioPlay scenario={scenario} nav={nav} />;
}
function EditCourseRoute({ nav }) {
  const { courseId } = useParams();
  const course = COURSES.find((c) => c.id === courseId);
  return <EditCourse course={course} nav={nav} />;
}
function ScenarioResultRoute({ nav, scenarioChoices }) {
  const { scenarioId } = useParams();
  const scenario = SCENARIOS.find((s) => s.id === scenarioId);
  return <ScenarioResult scenario={scenario} choices={scenarioChoices[scenarioId]} nav={nav} />;
}

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [tweaks, setTweaks] = useState({ photos: true, density: "spacious", motion: true, greeting: "Ready to set sail today?" });
  const [scenarioChoices, setScenarioChoices] = useState({});
  const [courseState, setCourseState] = useState(() => {
    const st = {};
    COURSES.forEach((c) => {
      const done = c.modules.filter((m) => m.status === "completed").map((m) => m.id);
      st[c.id] = { done, certified: false };
    });
    return st;
  });

  const scrollTop = () => { const el = document.getElementById("scroll-root"); if (el) el.scrollTo({ top: 0 }); };

  const nav = useMemo(() => ({
    go: (name) => { navigate(TAB_PATH[name] || "/"); scrollTop(); },
    backToDashboard: () => { navigate("/"); scrollTop(); },
    openCourse: (courseId) => { navigate(`/courses/${courseId}`); scrollTop(); },
    openModule: (courseId, moduleIndex) => { navigate(`/courses/${courseId}/module/${moduleIndex}`); scrollTop(); },
    openCompletion: (courseId) => {
      setCourseState((s) => ({ ...s, [courseId]: { ...s[courseId], certified: true } }));
      navigate(`/courses/${courseId}/completion`); scrollTop();
    },
    openPackage: (id) => { navigate(`/packages/${id}`); scrollTop(); },
    backToPackages: () => { navigate("/packages"); scrollTop(); },
    playScenario: (id) => { navigate(`/scenario/${id}`); scrollTop(); },
    scenarioResult: (id, choices) => {
      setScenarioChoices((prev) => ({ ...prev, [id]: choices }));
      navigate(`/scenario/${id}/result`); scrollTop();
    },
    backToScenarios: () => { navigate("/scenario"); scrollTop(); },
    editCourse: (courseId) => { navigate(`/manage/edit/${courseId}`); scrollTop(); },
    markComplete: (courseId, moduleId) => {
      setCourseState((s) => {
        const cur = s[courseId] || { done: [] };
        if (cur.done.includes(moduleId)) return s;
        return { ...s, [courseId]: { ...cur, done: [...cur.done, moduleId] } };
      });
    },
  }), [navigate]);

  const activeTab = getActiveTab(location.pathname);
  const onTab = (id) => { navigate(TAB_PATH[id] || "/"); scrollTop(); };

  return (
    <TweakCtx.Provider value={tweaks}>
      <div className={`h-screen flex overflow-hidden bg-mist ${tweaks.motion ? "" : "motion-off"} density-${tweaks.density}`}>
        <Sidebar tab={activeTab} onTab={onTab} />
        <main id="scroll-root" className="flex-1 overflow-y-auto min-w-0 h-screen">
          <div key={location.key} className="route-fade min-h-full">
            <Routes>
              <Route path="/"                                   element={<Dashboard nav={nav} courseState={courseState} />} />
              <Route path="/courses"                            element={<MyCourses nav={nav} courseState={courseState} />} />
              <Route path="/courses/:courseId"                  element={<CourseDetailRoute nav={nav} courseState={courseState} />} />
              <Route path="/courses/:courseId/module/:moduleIndex" element={<ContentViewerRoute nav={nav} courseState={courseState} />} />
              <Route path="/courses/:courseId/completion"       element={<CourseCompletionRoute nav={nav} />} />
              <Route path="/packages"                           element={<CruisePackages nav={nav} />} />
              <Route path="/packages/:packageId"                element={<PackageDetailRoute nav={nav} />} />
              <Route path="/scenario"                           element={<ScenarioPractice nav={nav} />} />
              <Route path="/scenario/:scenarioId"               element={<ScenarioPlayRoute nav={nav} />} />
              <Route path="/scenario/:scenarioId/result"        element={<ScenarioResultRoute nav={nav} scenarioChoices={scenarioChoices} />} />
              <Route path="/library"                            element={<ResourceLibrary nav={nav} />} />
              <Route path="/profile"                            element={<Profile nav={nav} courseState={courseState} />} />
              <Route path="/manage"                             element={<ManageCourses nav={nav} courseState={courseState} />} />
              <Route path="/manage/add"                         element={<AddCourse nav={nav} />} />
              <Route path="/manage/edit/:courseId"             element={<EditCourseRoute nav={nav} />} />
              <Route path="/agents"                             element={<AgentsScreen />} />
              <Route path="/studio"                             element={<CreativeStudio />} />
              <Route path="/analytics"                          element={<AnalyticsScreen />} />
              <Route path="*"                                   element={<Dashboard nav={nav} courseState={courseState} />} />
            </Routes>
          </div>
        </main>
        <TweaksHost tweaks={tweaks} onChange={setTweaks} />
      </div>
    </TweakCtx.Provider>
  );
}

export default App;

import { Link, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import {
  AlertTriangle,
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  CalendarCheck,
  ClipboardList,
  Code2,
  Database,
  FileText,
  FolderKanban,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Map,
  MessageSquareText,
  Mic,
  Radar,
  Rocket,
  ScanSearch,
  Search,
  Settings,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { useApp } from "@/context/AppContext";

type NavItem = {
  to: string;
  label: string;
  icon: LucideIcon;
  soon?: boolean;
  children?: { to: string; label: string; icon: LucideIcon }[];
};

const nav: NavItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  {
    to: "/analysis",
    label: "Analysis",
    icon: BarChart3,
    children: [
      { to: "/analysis/skill-gap", label: "Skill Gap", icon: BarChart3 },
      { to: "/analysis/resume", label: "Resume", icon: FileText },
      { to: "/analysis/readiness", label: "Readiness", icon: Radar },
      { to: "/analysis/assessment", label: "Assessment", icon: ClipboardList },
      { to: "/analysis/weaknesses", label: "Weaknesses", icon: AlertTriangle },
    ],
  },
  {
    to: "/preparation",
    label: "Preparation",
    icon: BookOpen,
    children: [
      { to: "/preparation/roadmap", label: "Roadmap", icon: Map },
      { to: "/preparation/skill-plan", label: "Skill Plan", icon: ListChecks },
      { to: "/preparation/projects", label: "Projects", icon: FolderKanban },
      { to: "/preparation/planner", label: "Task Planner", icon: CalendarCheck },
      { to: "/preparation/zero-to-job", label: "Zero to Job", icon: Rocket },
    ],
  },
  {
    to: "/practice",
    label: "Practice",
    icon: MessageSquareText,
    children: [
      { to: "/practice/mock-interview", label: "Mock Interview", icon: MessageSquareText },
      { to: "/practice/voice", label: "Voice Round", icon: Mic },
      { to: "/practice/coding", label: "Coding", icon: Code2 },
      { to: "/practice/questions", label: "Question Bank", icon: Database },
      { to: "/practice/evaluation", label: "Evaluation", icon: ScanSearch },
    ],
  },
  {
    to: "/placement",
    label: "Placement",
    icon: Briefcase,
    children: [
      { to: "/placement/resume-builder", label: "Resume Builder", icon: FileText },
      { to: "/placement/customizer", label: "Customizer", icon: ScanSearch },
      { to: "/placement/cover-letter", label: "Cover Letter", icon: MessageSquareText },
      { to: "/placement/job-match", label: "Job Match", icon: Briefcase },
      { to: "/placement/tracker", label: "Tracker", icon: FolderKanban },
      { to: "/placement/profile-analyzer", label: "Profile Analyzer", icon: BarChart3 },
    ],
  },
];

export function DashboardShell({ children }: { children?: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useApp();

  const handleLogout = () => {
    logout();
    navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border/50 bg-sidebar/60 backdrop-blur-xl">
        <div className="h-16 px-6 flex items-center border-b border-border/50">
          <Logo />
        </div>
        <nav className="flex-1 px-3 py-6 space-y-1">
          <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Workspace
          </p>
          {nav.map((item) => {
            const Icon = item.icon;
            const sectionActive = location.pathname.startsWith(item.to) && item.to !== "/dashboard";
            const exactActive = location.pathname === item.to;
            const active = exactActive || sectionActive;
            return (
              <div key={item.label}>
                <Link
                  to={item.to}
                  className={`group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                    active
                      ? "bg-gradient-to-r from-brand/20 to-violet/10 text-foreground ring-1 ring-brand/30"
                      : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={`h-4 w-4 ${active ? "text-brand" : ""}`}
                      strokeWidth={2.25}
                    />
                    {item.label}
                  </span>
                  {item.soon && (
                    <span className="text-[9px] uppercase tracking-wider rounded-full bg-amber/15 text-amber px-1.5 py-0.5">
                      soon
                    </span>
                  )}
                </Link>
                {item.children && sectionActive && (
                  <div className="mt-1 ml-3 pl-3 border-l border-border/60 space-y-0.5">
                    {item.children.map((c) => {
                      const CIcon = c.icon;
                      const cActive = location.pathname === c.to;
                      return (
                        <Link
                          key={c.to}
                          to={c.to}
                          className={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
                            cActive
                              ? "text-foreground bg-white/5"
                              : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent"
                          }`}
                        >
                          <CIcon className={`h-3.5 w-3.5 ${cActive ? "text-brand" : ""}`} />
                          {c.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-3 border-t border-border/50">
          <div className="glass rounded-2xl p-4">
            <div className="text-xs font-semibold uppercase tracking-widest text-amber mb-2">
              Streak
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-display text-2xl">{user?.streak ?? 0}</span>
              <span className="text-xs text-muted-foreground">days</span>
            </div>
            <div className="mt-2 text-xs text-muted-foreground">
              {user?.points.toLocaleString()} XP earned
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="mt-3 w-full inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-sidebar-accent transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 border-b border-border/50 bg-background/60 backdrop-blur-xl sticky top-0 z-40">
          <div className="h-full px-4 sm:px-8 flex items-center justify-between gap-4">
            <div className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search modules, jobs, topics..."
                className="w-full h-10 rounded-full bg-secondary/60 border border-border pl-10 pr-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring transition-all"
              />
            </div>
            <div className="flex items-center gap-2">
              <button className="h-10 w-10 inline-flex items-center justify-center rounded-full glass hover:bg-white/10 transition-colors relative">
                <Bell className="h-4 w-4" />
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-amber" />
              </button>
              <button className="h-10 w-10 inline-flex items-center justify-center rounded-full glass hover:bg-white/10 transition-colors">
                <Settings className="h-4 w-4" />
              </button>
              <div className="ml-2 flex items-center gap-3 pl-3 border-l border-border">
                <div className="hidden sm:block text-right leading-tight">
                  <div className="text-sm font-semibold text-foreground">
                    {user?.name ?? "Guest"}
                  </div>
                  <div className="text-xs text-muted-foreground">{user?.email}</div>
                </div>
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand to-violet flex items-center justify-center text-primary-foreground font-semibold text-sm">
                  {user?.name?.[0] ?? "G"}
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-8 py-8">{children ?? <Outlet />}</main>
      </div>
    </div>
  );
}

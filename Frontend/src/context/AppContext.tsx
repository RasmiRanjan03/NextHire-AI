import { createContext, useContext, useState, type ReactNode } from "react";

export type Scores = {
  resume: number;
  skill: number;
  interview: number;
};

export type Task = {
  id: string;
  title: string;
  done: boolean;
  due: string;
};

export type RoadmapStep = {
  id: string;
  phase: "Analysis" | "Preparation" | "Practice" | "Placement";
  title: string;
  status: "done" | "active" | "upcoming";
};

export type Activity = {
  id: string;
  text: string;
  time: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  streak: number;
  points: number;
};

type AppState = {
  user: User | null;
  isAuthenticated: boolean;
  scores: Scores;
  tasks: Task[];
  roadmap: RoadmapStep[];
  weaknesses: string[];
  activity: Activity[];
  login: (email: string, name?: string) => void;
  logout: () => void;
  updateScores: (s: Partial<Scores>) => void;
  toggleTask: (id: string) => void;
};

const defaultScores: Scores = { resume: 78, skill: 64, interview: 71 };

const defaultTasks: Task[] = [
  { id: "t1", title: "Complete React assessment", done: true, due: "Today" },
  { id: "t2", title: "Update resume with latest project", done: false, due: "Today" },
  { id: "t3", title: "Practice 3 DSA problems", done: false, due: "Tomorrow" },
  { id: "t4", title: "Mock interview: Frontend Engineer", done: false, due: "Fri" },
  { id: "t5", title: "Apply to 5 matched jobs", done: false, due: "This week" },
];

const defaultRoadmap: RoadmapStep[] = [
  { id: "r1", phase: "Analysis", title: "Skill gap report", status: "done" },
  { id: "r2", phase: "Analysis", title: "Resume audit", status: "done" },
  { id: "r3", phase: "Preparation", title: "30-day learning plan", status: "active" },
  { id: "r4", phase: "Preparation", title: "Project portfolio", status: "upcoming" },
  { id: "r5", phase: "Practice", title: "Mock interviews", status: "upcoming" },
  { id: "r6", phase: "Placement", title: "Job matching", status: "upcoming" },
];

const defaultWeaknesses = ["System Design", "Behavioral STAR", "SQL Joins", "Big-O analysis"];

const defaultActivity: Activity[] = [
  { id: "a1", text: "Completed React MCQ assessment — 84%", time: "2h ago" },
  { id: "a2", text: "Resume score improved from 71 → 78", time: "Yesterday" },
  { id: "a3", text: "Added project: Realtime Chat App", time: "2 days ago" },
  { id: "a4", text: "Mock interview completed — 7.2/10", time: "3 days ago" },
];

const defaultUser: User = {
  id: "u1",
  name: "Alex Morgan",
  email: "alex@nexthire.ai",
  streak: 12,
  points: 2480,
};

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(defaultUser);
  const [scores, setScores] = useState<Scores>(defaultScores);
  const [tasks, setTasks] = useState<Task[]>(defaultTasks);
  const [roadmap] = useState<RoadmapStep[]>(defaultRoadmap);
  const [weaknesses] = useState<string[]>(defaultWeaknesses);
  const [activity] = useState<Activity[]>(defaultActivity);

  const login = (email: string, name?: string) => {
    setUser({
      id: "u1",
      name: name ?? email.split("@")[0],
      email,
      streak: 12,
      points: 2480,
    });
  };

  const logout = () => setUser(null);

  const updateScores = (s: Partial<Scores>) => setScores((prev) => ({ ...prev, ...s }));

  const toggleTask = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <AppContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        scores,
        tasks,
        roadmap,
        weaknesses,
        activity,
        login,
        logout,
        updateScores,
        toggleTask,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

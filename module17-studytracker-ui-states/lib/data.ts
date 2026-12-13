export type StudySession = {
  id: string;
  subject: string;
  topic: string;
  minutes: number;
  date: string;
};

export type DashboardData = {
  weeklyMinutes: number;
  sessions: StudySession[];
};

export type SimulationMode = "slow" | "error" | "empty" | null;

const demoSessions: StudySession[] = [
  { id: "session-1", subject: "JavaScript", topic: "Масиви та методи", minutes: 60, date: "2026-12-12" },
  { id: "session-2", subject: "TypeScript", topic: "Типізація об’єктів", minutes: 45, date: "2026-12-11" },
  { id: "session-3", subject: "React", topic: "Компоненти й props", minutes: 90, date: "2026-12-10" },
];

function delay(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

/** Тестові дані для dashboard; режими симуляції доступні лише в dev. */
export async function getDashboardData(
  simulate: SimulationMode,
  isDevelopment: boolean,
): Promise<DashboardData> {
  if (isDevelopment && simulate === "slow") await delay(2000);

  if (isDevelopment && simulate === "error") {
    throw new Error("Імітована помилка завантаження занять.");
  }

  if (isDevelopment && simulate === "empty") {
    return { weeklyMinutes: 0, sessions: [] };
  }

  return {
    weeklyMinutes: demoSessions.reduce((total, session) => total + session.minutes, 0),
    sessions: demoSessions.map((session) => ({ ...session })),
  };
}

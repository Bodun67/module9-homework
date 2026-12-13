"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { getDashboardData, type DashboardData, type SimulationMode } from "@/lib/data";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ErrorState } from "./ui/error-state";
import { Skeleton } from "./ui/skeleton";

type DashboardState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "success"; data: DashboardData };

type DashboardProps = {
  simulate: SimulationMode;
  isDevelopment: boolean;
};

function LoadingState() {
  return (
    <div className="dashboard-states" aria-label="Заняття завантажуються">
      <Card className="week-card loading-card">
        <div className="skeleton-heading"><Skeleton className="skeleton-label" /><Skeleton className="skeleton-icon" /></div>
        <Skeleton className="skeleton-total" label="Завантажується підсумок тижня" />
        <Skeleton className="skeleton-caption" />
      </Card>
      <div className="session-grid" aria-label="Завантажуються три картки занять">
        {[1, 2, 3].map((item) => (
          <Card className="session-card loading-card" key={item}>
            <Skeleton className="skeleton-label" label={`Завантажується картка заняття ${item}`} />
            <Skeleton className="skeleton-session-title" />
            <Skeleton className="skeleton-session-line" />
            <Skeleton className="skeleton-session-line skeleton-session-line--short" />
          </Card>
        ))}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <Card className="state-card empty-state" role="status">
      <span className="state-icon" aria-hidden="true">＋</span>
      <h2>Ще немає жодного заняття</h2>
      <p>Додай перше заняття, щоб стежити за навчальним тижнем.</p>
      <Link className="ui-button ui-button--primary" href="#lesson-form">Перейти до форми</Link>
    </Card>
  );
}

function WeeklySummary({ weeklyMinutes }: { weeklyMinutes: number }) {
  const hours = Math.floor(weeklyMinutes / 60);
  const minutes = weeklyMinutes % 60;

  return (
    <Card className="week-card">
      <div className="card-heading"><h2>Підсумок тижня</h2><span aria-hidden="true">◷</span></div>
      <p className="weekly-total">{hours}<small> год</small> {minutes}<small> хв</small></p>
      <p className="muted">Час, присвячений навчанню цього тижня</p>
    </Card>
  );
}

export function Dashboard({ simulate, isDevelopment }: DashboardProps) {
  const [state, setState] = useState<DashboardState>({ status: "loading" });

  const load = useCallback(async () => {
    setState({ status: "loading" });
    try {
      const data = await getDashboardData(simulate, isDevelopment);
      setState({ status: "success", data });
    } catch {
      setState({ status: "error" });
    }
  }, [isDevelopment, simulate]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <main className="page-content dashboard-page">
      <header className="page-intro">
        <p className="eyebrow">ТВІЙ НАВЧАЛЬНИЙ РИТМ</p>
        <h1>Огляд навчання</h1>
        <p className="muted">Короткий підсумок тижня та останні заняття.</p>
      </header>

      {state.status === "loading" ? <LoadingState /> : null}
      {state.status === "error" ? <ErrorState onRetry={() => void load()} /> : null}
      {state.status === "success" ? (
        <>
          <WeeklySummary weeklyMinutes={state.data.weeklyMinutes} />
          {state.data.sessions.length === 0 ? <EmptyState /> : (
            <section className="sessions-section" aria-labelledby="sessions-heading">
              <div className="card-heading"><h2 id="sessions-heading">Останні заняття</h2><span className="muted">{state.data.sessions.length} з 3</span></div>
              <div className="session-grid">
                {state.data.sessions.slice(0, 3).map((session) => (
                  <Card className="session-card" key={session.id}>
                    <span className="session-subject">{session.subject}</span>
                    <h3>{session.topic}</h3>
                    <p className="muted">{session.date}</p>
                    <strong className="session-duration">{session.minutes} хв</strong>
                  </Card>
                ))}
              </div>
            </section>
          )}
        </>
      ) : null}

      <Card className="lesson-form-card" id="lesson-form">
        <p className="eyebrow">НОВИЙ ЗАПИС</p>
        <h2>Додати заняття</h2>
        <form className="lesson-form">
          <label>Предмет<select defaultValue=""><option value="" disabled>Обери предмет</option><option>JavaScript</option><option>TypeScript</option><option>React</option></select></label>
          <label>Тема<input type="text" placeholder="Наприклад, компоненти React" /></label>
          <label>Тривалість, хв<input type="number" min="1" placeholder="60" /></label>
          <Button type="button" variant="secondary">Зберегти заняття</Button>
        </form>
      </Card>
    </main>
  );
}

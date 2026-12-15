import { Compass, Sparkles } from "lucide-react";
import Link from "next/link";
import { DesktopNavigation, MobileNavigation } from "@/components/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { DirectionSummary } from "@/components/direction-summary";
import { GoalsSummary } from "@/components/goals-summary";

export default function Home() {
  return (
    <div className="app-shell" id="home">
      <DesktopNavigation />

      <main className="main-content">
        <header className="topbar">
          <a className="mobile-brand" href="#home" aria-label="TIZOOMA home">
            <span className="brand-mark" aria-hidden="true">
              <Compass size={18} />
            </span>
            <span>TIZOOMA</span>
          </a>
          <div className="topbar-actions">
            <ThemeToggle />
          </div>
        </header>

        <div className="dashboard">
          <section className="welcome-panel" aria-labelledby="welcome-title">
            <div className="welcome-overlay" />
            <div className="welcome-content">
              <p className="eyebrow">Welcome back</p>
              <h1 id="welcome-title">What matters to you now?</h1>
              <p className="welcome-focus">
                A quiet place to understand what matters and choose a thoughtful next step.
              </p>
              <Button size="sm" asChild>
                <Link href="/direction">
                  <Compass aria-hidden="true" size={16} />
                  Set a direction
                </Link>
              </Button>
            </div>
          </section>

          <section className="bento-grid" aria-label="Personal development overview">
            <article className="bento-card direction-card" id="direction">
              <div className="section-heading">
                <h2>My direction</h2>
                <a className="text-action" href="/direction">
                  Open
                </a>
              </div>
              <DirectionSummary />
            </article>

            <article className="bento-card goals-card" id="goals">
              <div className="section-heading">
                <h2>Active goals</h2>
                <a className="text-action" href="/goals">Open</a>
              </div>
              <GoalsSummary />
            </article>

            <article className="bento-card companion-card" id="companion">
              <div className="companion-icon" aria-hidden="true">
                <Sparkles size={20} />
              </div>
              <div>
                <span className="card-kicker">Thinking partner</span>
                <h2>Companion</h2>
                <p>A private thinking partner for goals, challenges and reflection.</p>
              </div>
              <Button variant="secondary" size="sm" asChild>
                <Link href="/companion">Open companion</Link>
              </Button>
            </article>
          </section>
        </div>
      </main>

      <MobileNavigation />
    </div>
  );
}

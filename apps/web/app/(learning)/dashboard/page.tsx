import Link from "next/link";
import { getMyData, getCurriculum } from "@/lib/server/services";
import { requireCompletedOnboarding } from "@/lib/server/auth";
import { label, recommendedLevel } from "@thinktrace/shared";
import { Card, PageHeader, Badge } from "@thinktrace/ui";
export default async function Dashboard() {
  const { profile } = await requireCompletedOnboarding();
  const [data, curriculum] = await Promise.all([getMyData(), getCurriculum()]);
  return (
    <>
      <PageHeader
        eyebrow="YOUR LEARNING WORKSPACE"
        title={`Welcome, ${data.user.name.split(" ")[0]}.`}
        description="Small steps. Clear thinking. A path that’s yours."
      />
      <div className="stat-grid">
        {[
          ["Lessons completed", "0", "Lessons arrive in Phase 2"],
          ["Problems solved", "0", "Practice arrives in Phase 4"],
          ["Current mastery", "Not available", "Mastery arrives in Phase 7"],
          ["Revision tasks", "Not available", "Revision arrives in Phase 7"],
        ].map(([title, value, note]) => (
          <Card key={title}>
            <p className="stat-label">{title}</p>
            <div className="stat-value">{value}</div>
            <p className="small-text" style={{ marginBottom: 0, marginTop: 8 }}>
              {note}
            </p>
          </Card>
        ))}
      </div>
      <div className="dashboard-grid">
        <div className="stack">
          <Card>
            <p className="eyebrow">YOUR NEXT STEP</p>
            <h2>See how the ideas connect.</h2>
            <p>
              Explore the curriculum, follow the prerequisites, and find a
              starting point. Your plan suggests Level{" "}
              {recommendedLevel(profile.experienceLevel)} based on your
              experience.
            </p>
            <Link className="button primary" href="/roadmap">
              View roadmap →
            </Link>
          </Card>
          <Card>
            <div className="split">
              <h2>Your learning plan</h2>
              <Link href="/settings" className="text-link">
                Edit plan ↗
              </Link>
            </div>
            <dl className="plan-list">
              {[
                ["Language", label(profile.primaryLanguage)],
                ["Experience", label(profile.experienceLevel)],
                ["Goal", label(profile.learningGoal)],
                ["Daily target", `${profile.dailyStudyMinutes} minutes`],
                ["Weekly rhythm", `${profile.weeklyStudyDays} days`],
                ["Timezone", profile.timezone],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <Card>
            <h2>Account activity</h2>
            <p className="small-text">
              Real account activity, separate from academic progress.
            </p>
            <ul className="activity-list">
              {data.events.map((e) => (
                <li key={e.id}>
                  <span>{label(e.eventType)}</span>
                  <time dateTime={e.occurredAt.toISOString()}>
                    {new Intl.DateTimeFormat("en", {
                      dateStyle: "medium",
                      timeZone: profile.timezone,
                    }).format(e.occurredAt)}
                  </time>
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <div className="stack">
          <Card>
            <h2>The road ahead</h2>
            {curriculum.levels.map((l) => (
              <Link
                href={`/roadmap?level=${l.id}`}
                className="compact-level"
                key={l.id}
              >
                <span>
                  <span className="mono accent">0{l.displayOrder}</span>{" "}
                  {l.title}
                </span>
                <span className="small-text muted">
                  {curriculum.modules.filter((m) => m.levelId === l.id).length}{" "}
                  modules
                  <br />
                  Planned
                </span>
              </Link>
            ))}
          </Card>
          <Card>
            <Badge>Upcoming</Badge>
            <h2 style={{ marginTop: 15 }}>Tools for deeper understanding</h2>
            <p>
              Interactive lessons, algorithm labs, a coding workspace, guided
              problem-solving and AI mentoring are on the roadmap.
            </p>
            <Link href="/learn" className="text-link">
              What’s coming next →
            </Link>
          </Card>
        </div>
      </div>
    </>
  );
}

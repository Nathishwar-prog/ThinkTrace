import Link from "next/link";
import { notFound } from "next/navigation";
import { modules } from "@thinktrace/curriculum";
import { PageHeader, Card, Badge } from "@thinktrace/ui";
import { moduleLessons, availableModules, content } from "@/lib/server/content";
import { learningSnapshot } from "@/lib/server/learning";
export default async function Module({
  params,
}: {
  params: Promise<{ moduleSlug: string }>;
}) {
  const { moduleSlug } = await params;
  const courseModule = availableModules.find((m) => m.slug === moduleSlug);
  if (!courseModule) notFound();
  const ls = moduleLessons(courseModule.id);
  const state = await learningSnapshot();
  const done = ls.filter((l) => state.completed.includes(l.meta.id)).length;
  const next = ls.find((l) => !state.completed.includes(l.meta.id)) ?? ls[0];
  const nextModule =
    availableModules[availableModules.indexOf(courseModule) + 1];
  return (
    <>
      <PageHeader
        eyebrow="COURSE MODULE"
        title={courseModule.title}
        description={courseModule.description}
      />
      <Card>
        <Badge>{courseModule.difficulty.toLowerCase()}</Badge>
        <p>
          {ls.length} lessons ·{" "}
          {ls.reduce(
            (n, l) =>
              n + ("estimatedMinutes" in l.meta ? l.meta.estimatedMinutes : 0),
            0,
          )}{" "}
          minutes · {done}/{ls.length} completed
        </p>
        <progress value={done} max={ls.length} aria-label="Module progress" />
        <p>
          Prerequisite recommendations:{" "}
          {courseModule.prerequisites
            .map((id) => modules.find((m) => m.id === id)?.title)
            .join(", ") || "No prior module required"}
          . These recommendations do not lock lessons.
        </p>
        <Link className="button primary" href={next.path}>
          {done ? "Resume learning" : "Start learning"}
        </Link>
      </Card>
      <h2>Learning outcomes and lessons</h2>
      <ol className="lesson-list">
        {ls.map((l) => (
          <li key={l.meta.id}>
            <Link href={l.path}>
              <span>
                {state.completed.includes(l.meta.id)
                  ? "✓ Completed"
                  : "Lesson " + l.meta.order}
              </span>
              <h3>{l.meta.title}</h3>
              <p>{l.meta.description}</p>
            </Link>
            {"objectives" in l.meta && (
              <ul>
                {l.meta.objectives.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
      <h2>Related reference</h2>
      {content
        .filter(
          (e) =>
            e.kind === "article" &&
            "relatedLessons" in e.meta &&
            e.meta.relatedLessons.some((id) =>
              ls.some((l) => l.meta.id === id),
            ),
        )
        .map((e) => (
          <p key={e.meta.id}>
            <Link href={e.path}>{e.meta.title}</Link>
          </p>
        ))}
      {nextModule && (
        <Link href={`/learn/${nextModule.slug}`}>
          Recommended next module: {nextModule.title} →
        </Link>
      )}
    </>
  );
}

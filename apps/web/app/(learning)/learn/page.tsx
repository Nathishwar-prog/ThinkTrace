import Link from "next/link";
import { modules } from "@thinktrace/curriculum";
import { PageHeader, Card } from "@thinktrace/ui";
import { CourseLibrary } from "@/components/learning/library";
import { learningSnapshot } from "@/lib/server/learning";
import { moduleLessons } from "@/lib/server/content";
export default async function Learn() {
  const state = await learningSnapshot();
  return (
    <>
      <PageHeader
        eyebrow="LEARN THE LOGIC"
        title="Your course library"
        description="Build understanding through worked examples, careful reasoning and practical knowledge checks."
      />
      {state.recommended && (
        <Card>
          <p className="eyebrow">CONTINUE LEARNING</p>
          <h2>{state.recommended.meta.title}</h2>
          <p>{state.recommendationReason}</p>
          <Link className="button primary" href={state.recommended.path}>
            Open lesson →
          </Link>
        </Card>
      )}
      <CourseLibrary
        courses={modules.map((m) => {
          const ls = moduleLessons(m.id);
          return {
            ...m,
            count: ls.length,
            minutes: ls.reduce(
              (n, l) =>
                n +
                ("estimatedMinutes" in l.meta ? l.meta.estimatedMinutes : 0),
              0,
            ),
            completed: ls.filter((l) => state.completed.includes(l.meta.id))
              .length,
            started: ls.some((l) =>
              state.progress.some((p) => p.lessonId === l.meta.id),
            ),
          };
        })}
      />
    </>
  );
}

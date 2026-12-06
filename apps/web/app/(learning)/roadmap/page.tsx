import { learningSnapshot } from "@/lib/server/learning";
import { moduleLessons } from "@/lib/server/content";
import { Suspense } from "react";
import { requireCompletedOnboarding } from "@/lib/server/auth";
import { getCurriculum } from "@/lib/server/services";
import { Roadmap } from "@/components/roadmap";
import { PageHeader, Alert } from "@thinktrace/ui";
import { recommendedLevel } from "@thinktrace/shared";
export default async function Page() {
  const { profile } = await requireCompletedOnboarding();
  const data = await getCurriculum();
  const learning = await learningSnapshot();
  const enriched = data.modules.map((m) => {
    const ls = moduleLessons(m.id);
    return {
      ...m,
      lessonCount: ls.length,
      completedLessons: ls.filter((l) => learning.completed.includes(l.meta.id))
        .length,
      estimatedMinutes: ls.reduce(
        (sum, l) =>
          sum + ("estimatedMinutes" in l.meta ? l.meta.estimatedMinutes : 0),
        0,
      ),
    };
  });
  return (
    <>
      <PageHeader
        eyebrow="YOUR LEARNING MAP"
        title="Follow the connections."
        description="Explore six levels of DSA, from first principles to advanced problem-solving."
      />
      <Alert>
        Suggested start: Level {recommendedLevel(profile.experienceLevel)},
        based on your selected experience. Explore any topic freely.
      </Alert>
      <Suspense>
        <Roadmap levels={data.levels} modules={enriched} />
      </Suspense>
    </>
  );
}

import { Suspense } from "react";
import { requireCompletedOnboarding } from "@/lib/server/auth";
import { getCurriculum } from "@/lib/server/services";
import { Roadmap } from "@/components/roadmap";
import { PageHeader, Alert } from "@thinktrace/ui";
import { recommendedLevel } from "@thinktrace/shared";
export default async function Page() {
  const { profile } = await requireCompletedOnboarding();
  const data = await getCurriculum();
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
        <Roadmap {...data} />
      </Suspense>
    </>
  );
}

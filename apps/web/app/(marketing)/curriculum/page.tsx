import { Suspense } from "react";
import { getCurriculum } from "@/lib/server/services";
import { Roadmap } from "@/components/roadmap";
import { PageHeader, LoadingState } from "@thinktrace/ui";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Curriculum",
  alternates: { canonical: "/curriculum" },
};
export default async function Curriculum() {
  const data = await getCurriculum();
  return (
    <main id="main" className="container section">
      <PageHeader
        eyebrow="THE BIG PICTURE"
        title="Your path to algorithmic thinking"
        description="Six connected levels. Forty modules. Explore the concepts and the relationships between them."
      />
      <Suspense fallback={<LoadingState />}>
        <Roadmap {...data} />
      </Suspense>
    </main>
  );
}

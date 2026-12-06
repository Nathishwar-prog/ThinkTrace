import { PageHeader } from "@thinktrace/ui";
import { learningSnapshot } from "@/lib/server/learning";
import { content } from "@/lib/server/content";
import { Notebook } from "@/components/learning/personal";
export default async function Notes({
  searchParams,
}: {
  searchParams: Promise<{ lesson?: string }>;
}) {
  const { lesson } = await searchParams;
  const state = await learningSnapshot();
  return (
    <>
      <PageHeader
        eyebrow="PRIVATE NOTEBOOK"
        title="Notes"
        description="Capture questions, insights and reasoning in your own words."
      />
      <Notebook
        notes={state.notes.filter((n) => !lesson || n.lessonId === lesson)}
        links={Object.fromEntries(
          content.map((e) => [
            e.meta.id,
            { title: e.meta.title, path: e.path },
          ]),
        )}
      />
    </>
  );
}

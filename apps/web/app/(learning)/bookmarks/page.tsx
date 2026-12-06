import { PageHeader } from "@thinktrace/ui";
import { learningSnapshot } from "@/lib/server/learning";
import { findContent } from "@/lib/server/content";
import { SavedItems } from "@/components/learning/personal";
export default async function Bookmarks() {
  const state = await learningSnapshot();
  return (
    <>
      <PageHeader
        eyebrow="YOUR REFERENCE SHELF"
        title="Bookmarks"
        description="Saved lessons and documentation, ready when you need them."
      />
      <SavedItems
        items={state.saved.map((b) => {
          const id = b.lessonId ?? b.articleId!;
          const e = findContent(id);
          return {
            id,
            title: e?.meta.title ?? "Retired content",
            path: e?.path ?? "/learn",
            kind: b.lessonId ? "lesson" : "article",
            date: b.createdAt.toISOString(),
            available: Boolean(e),
          };
        })}
      />
    </>
  );
}

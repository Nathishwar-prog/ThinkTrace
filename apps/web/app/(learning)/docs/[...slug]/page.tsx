import Link from "next/link";
import { notFound } from "next/navigation";
import { content } from "@/lib/server/content";
import { learningSnapshot } from "@/lib/server/learning";
import { renderers } from "@/generated/registry";
import { mdxComponents } from "@/components/learning/mdx";
import { LessonWorkspace } from "@/components/learning/workspace";
import { BookmarkButton } from "@/components/learning/actions";
export default async function Article({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const articles = content.filter((e) => e.kind === "article");
  const entry = articles.find((e) => e.meta.slug === slug.join("/"));
  if (!entry) notFound();
  const state = await learningSnapshot();
  const Content = renderers[entry.meta.id as keyof typeof renderers];
  const at = articles.indexOf(entry);
  return (
    <LessonWorkspace
      headings={entry.headings}
      navigation={articles.map((e) => ({
        title: e.meta.title,
        path: e.path,
        current: e.meta.id === entry.meta.id,
        completed: false,
      }))}
    >
      <p className="eyebrow">
        <Link href="/docs">Documentation</Link> / Reference
      </p>
      <h1>{entry.meta.title}</h1>
      <p className="lesson-description">{entry.meta.description}</p>
      <BookmarkButton
        id={entry.meta.id}
        initial={state.saved.some((b) => b.articleId === entry.meta.id)}
      />
      <Content components={mdxComponents} />
      <nav
        className="lesson-pagination"
        aria-label="Previous and next articles"
      >
        {articles[at - 1] ? (
          <Link href={articles[at - 1].path}>
            ← {articles[at - 1].meta.title}
          </Link>
        ) : (
          <span />
        )}
        {articles[at + 1] && (
          <Link href={articles[at + 1].path}>
            {articles[at + 1].meta.title} →
          </Link>
        )}
      </nav>
    </LessonWorkspace>
  );
}

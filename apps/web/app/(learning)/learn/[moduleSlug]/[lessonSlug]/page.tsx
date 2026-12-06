import Link from "next/link";
import { notFound } from "next/navigation";
import { safeQuestion } from "@thinktrace/content-engine";
import { content, moduleLessons, questions } from "@/lib/server/content";
import { learningSnapshot } from "@/lib/server/learning";
import { renderers } from "@/generated/registry";
import { mdxComponents } from "@/components/learning/mdx";
import { LessonWorkspace } from "@/components/learning/workspace";
import { CodeLanguageProvider } from "@/components/learning/educational";
import {
  BookmarkButton,
  KnowledgeCheck,
  LessonControls,
  NoteEditor,
} from "@/components/learning/actions";
export default async function LessonPage({
  params,
}: {
  params: Promise<{ moduleSlug: string; lessonSlug: string }>;
}) {
  const { moduleSlug, lessonSlug } = await params;
  const entry = content.find(
    (e) =>
      e.kind === "lesson" && e.path === `/learn/${moduleSlug}/${lessonSlug}`,
  );
  if (!entry || !("moduleId" in entry.meta)) notFound();
  const state = await learningSnapshot();
  const ls = moduleLessons(entry.meta.moduleId);
  const at = ls.findIndex((l) => l.meta.id === entry.meta.id);
  const Content = renderers[entry.meta.id as keyof typeof renderers];
  const progress = state.progress.find((p) => p.lessonId === entry.meta.id);
  return (
    <CodeLanguageProvider initial={state.primaryLanguage}>
      <LessonWorkspace
        id={entry.meta.id}
        headings={entry.headings}
        position={state.positions.find((p) => p.lessonId === entry.meta.id)}
        navigation={ls.map((l) => ({
          title: l.meta.title,
          path: l.path,
          current: l.meta.id === entry.meta.id,
          completed: state.completed.includes(l.meta.id),
        }))}
      >
        <p className="eyebrow">
          <Link href="/learn">Courses</Link> /{" "}
          <Link href={`/learn/${moduleSlug}`}>
            {moduleSlug.replaceAll("-", " ")}
          </Link>{" "}
          / Lesson {entry.meta.order}
        </p>
        <h1>{entry.meta.title}</h1>
        <p className="lesson-description">{entry.meta.description}</p>
        <p className="small-text">
          {entry.meta.estimatedMinutes} min · {entry.meta.difficulty} · Version{" "}
          {entry.meta.version}
        </p>
        <BookmarkButton
          id={entry.meta.id}
          initial={state.saved.some((b) => b.lessonId === entry.meta.id)}
        />
        <Content components={mdxComponents} />
        <h2 id="activities">Apply your understanding</h2>
        {questions
          .filter((q) => q.lessonId === entry.meta.id)
          .map((q) => (
            <KnowledgeCheck
              key={q.id}
              question={safeQuestion(q)}
              passed={state.history.some(
                (a) => a.questionId === q.id && a.questionVersion === q.version,
              )}
            />
          ))}
        <LessonControls
          id={entry.meta.id}
          completed={progress?.status === "COMPLETED"}
          versionUpdated={Boolean(
            progress?.lastCompletedVersion &&
            progress.lastCompletedVersion < entry.meta.version,
          )}
        />
        <NoteEditor lessonId={entry.meta.id} />
        <p>
          <Link href={`/notes?lesson=${entry.meta.id}`}>
            View your notes for this lesson →
          </Link>
        </p>
        <nav
          className="lesson-pagination"
          aria-label="Previous and next lessons"
        >
          {ls[at - 1] ? (
            <Link href={ls[at - 1].path}>← {ls[at - 1].meta.title}</Link>
          ) : (
            <span />
          )}
          {ls[at + 1] && (
            <Link href={ls[at + 1].path}>{ls[at + 1].meta.title} →</Link>
          )}
        </nav>
      </LessonWorkspace>
    </CodeLanguageProvider>
  );
}

"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, Input } from "@thinktrace/ui";
import { BookmarkButton, NoteEditor, type Note } from "./actions";
export function SavedItems({
  items,
}: {
  items: {
    id: string;
    title: string;
    path: string;
    kind: string;
    date: string;
    available: boolean;
  }[];
}) {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("");
  const shown = items.filter(
    (i) =>
      (!kind || i.kind === kind) &&
      i.title.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <div className="course-filters">
        <label>
          Search saved items
          <Input value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <label>
          Content type
          <select value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="">All types</option>
            <option value="lesson">Lessons</option>
            <option value="article">Documentation</option>
          </select>
        </label>
      </div>
      <p>Newest saved first</p>
      {!shown.length && (
        <p>
          No saved items match. Bookmark a lesson or reference article to find
          it here.
        </p>
      )}
      <div className="course-grid">
        {shown.map((i) => (
          <Card key={i.id}>
            <p className="eyebrow">{i.kind}</p>
            <h2>
              {i.available ? <Link href={i.path}>{i.title}</Link> : i.title}
            </h2>
            <p>
              {i.available
                ? `Saved ${new Date(i.date).toLocaleDateString()}`
                : "This content has been retired. Your bookmark is preserved."}
            </p>
            <BookmarkButton id={i.id} initial />
          </Card>
        ))}
      </div>
    </>
  );
}
export function Notebook({
  notes,
  links,
}: {
  notes: Note[];
  links: Record<string, { title: string; path: string }>;
}) {
  const [q, setQ] = useState("");
  const router = useRouter();
  const shown = notes.filter((n) =>
    (n.title + " " + n.body).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <label>
        Search private notes
        <Input value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      {!shown.length && (
        <p>
          No notes yet or no matches. Open a lesson to write a private note.
        </p>
      )}
      {shown.map((n) => (
        <section key={n.id}>
          <p>
            {links[n.lessonId] ? (
              <Link
                href={
                  links[n.lessonId].path +
                  (n.headingId ? `#${n.headingId}` : "")
                }
              >
                {links[n.lessonId].title}
              </Link>
            ) : (
              "Retired lesson"
            )}
          </p>
          <NoteEditor
            lessonId={n.lessonId}
            note={n}
            onSaved={() => router.refresh()}
          />
        </section>
      ))}
    </>
  );
}

import { requireAdmin } from "@/lib/server/auth";
import {
  database,
  lessons,
  articles,
  contentRevisions,
} from "@thinktrace/database";
import { desc } from "drizzle-orm";
import { questions, availableModules } from "@/lib/server/content";
import { Card, PageHeader } from "@thinktrace/ui";
export default async function ContentAdmin({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string; module?: string }>;
}) {
  await requireAdmin();
  const filters = await searchParams;
  const { db } = database();
  const [ls, docs, revisions] = await Promise.all([
    db.select().from(lessons),
    db.select().from(articles),
    db
      .select()
      .from(contentRevisions)
      .orderBy(desc(contentRevisions.createdAt))
      .limit(1),
  ]);
  const rows = [
    ...ls.map((l) => ({ ...l, kind: "lesson", module: l.moduleId })),
    ...docs.map((d) => ({ ...d, kind: "article", module: "" })),
  ].filter(
    (r) =>
      (!filters.q ||
        (r.title + " " + r.id)
          .toLowerCase()
          .includes(filters.q.toLowerCase())) &&
      (!filters.status || r.publicationStatus === filters.status) &&
      (!filters.module || r.module === filters.module),
  );
  return (
    <>
      <PageHeader
        eyebrow="ADMINISTRATION"
        title="Content overview"
        description="Read-only publication metadata and synchronization history."
      />
      <div className="stat-grid">
        {[
          ["Modules", `40 total · ${availableModules.length} published`],
          [
            "Lessons",
            `${ls.filter((l) => l.publicationStatus === "PUBLISHED").length} published · ${ls.filter((l) => l.publicationStatus === "DRAFT").length} drafts`,
          ],
          ["Documentation", String(docs.length)],
          ["Knowledge checks", String(questions.length)],
        ].map(([label, value]) => (
          <Card key={label}>
            <p>{label}</p>
            <h2>{value}</h2>
          </Card>
        ))}
      </div>
      <p>
        Languages: Java, Python, C++, JavaScript. Last content revision:{" "}
        {revisions[0]?.createdAt.toISOString() ?? "Not synchronized"}.
      </p>
      <form className="course-filters">
        <label>
          Search metadata
          <input name="q" defaultValue={filters.q} />
        </label>
        <label>
          Status
          <select name="status" defaultValue={filters.status}>
            <option value="">All statuses</option>
            {["DRAFT", "REVIEW", "PUBLISHED", "ARCHIVED"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Module
          <select name="module" defaultValue={filters.module}>
            <option value="">All modules</option>
            {availableModules.map((m) => (
              <option key={m.id} value={m.id}>
                {m.title}
              </option>
            ))}
          </select>
        </label>
        <button className="button primary">Apply filters</button>
      </form>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Status</th>
              <th>Version</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.title}</td>
                <td>{r.kind}</td>
                <td>{r.publicationStatus}</td>
                <td>{r.contentVersion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

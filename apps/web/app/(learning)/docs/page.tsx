import Link from "next/link";
import { PageHeader, Card } from "@thinktrace/ui";
import { content } from "@/lib/server/content";
import { ContentSearch } from "@/components/learning/library";
export default function Docs() {
  const articles = content.filter((e) => e.kind === "article");
  return (
    <>
      <PageHeader
        eyebrow="REFERENCE LIBRARY"
        title="Documentation"
        description="Definitions, implementation contracts, complexity and common pitfalls. Find a precise answer and return to your work."
      />
      <ContentSearch />
      <div className="course-grid">
        {[
          ...new Set(
            articles.map((e) => ("category" in e.meta ? e.meta.category : "")),
          ),
        ].map((category) => (
          <Card key={category}>
            <h2>{category.replaceAll("-", " ")}</h2>
            <ul>
              {articles
                .filter(
                  (e) => "category" in e.meta && e.meta.category === category,
                )
                .map((e) => (
                  <li key={e.meta.id}>
                    <Link href={e.path}>{e.meta.title}</Link>
                  </li>
                ))}
            </ul>
          </Card>
        ))}
      </div>
      <p>
        <Link href="/learn">Prefer a guided path? Explore courses →</Link>
      </p>
    </>
  );
}

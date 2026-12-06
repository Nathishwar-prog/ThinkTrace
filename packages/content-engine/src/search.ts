import { modules } from "@thinktrace/curriculum";
import MiniSearch from "minisearch";
import { type Entry } from "./schema";
import { contentPath } from "./source";
export const searchOptions = {
  fields: ["title", "headings", "tags", "description", "body"],
  storeFields: ["title", "description", "path", "kind"],
  searchOptions: {
    boost: { title: 12, headings: 7, tags: 5, description: 3, body: 1 },
    prefix: true,
    fuzzy: 0.15,
  },
};
export function createSearch(entries: Entry[]) {
  const index = new MiniSearch(searchOptions);
  index.addAll(
    entries
      .filter((e) => e.meta.status === "PUBLISHED")
      .map((e) => ({
        id: e.meta.id,
        title: e.meta.title,
        description: e.meta.description,
        headings: e.headings.map((h) => h.title).join(" "),
        tags: e.meta.tags.join(" "),
        body: e.body.replace(/<[^>]+>/g, " "),
        path: contentPath(e),
        kind: e.kind,
      })),
  );
  const available = modules.filter(
    (m) =>
      entries.filter(
        (e) =>
          e.kind === "lesson" &&
          e.meta.moduleId === m.id &&
          e.meta.status === "PUBLISHED",
      ).length >= 4,
  );
  index.addAll(
    available.map((m) => ({
      id: m.id,
      title: m.title,
      description: m.description,
      headings: "",
      tags: m.slug,
      body: "",
      path: `/learn/${m.slug}`,
      kind: "module",
    })),
  );
  return index;
}

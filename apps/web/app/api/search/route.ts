import { api } from "@/lib/server/api";
import MiniSearch from "minisearch";
import index from "@/generated/search.json";
const search = MiniSearch.loadJS(index, {
  fields: ["title", "headings", "tags", "description", "body"],
  storeFields: ["title", "description", "path", "kind"],
});
export const GET = (request: Request) =>
  api(request, async () => {
    const q =
      new URL(request.url).searchParams.get("q")?.slice(0, 100).trim() ?? "";
    return q
      ? search
          .search(q, {
            prefix: true,
            fuzzy: 0.15,
            boost: { title: 12, headings: 7, tags: 5, description: 3, body: 1 },
          })
          .sort(
            (a, b) =>
              Number(String(b.title).toLowerCase() === q.toLowerCase()) -
                Number(String(a.title).toLowerCase() === q.toLowerCase()) ||
              b.score - a.score,
          )
          .slice(0, 15)
          .map(({ id, title, description, path, kind }) => ({
            id,
            title,
            description,
            path,
            kind,
          }))
      : [];
  });

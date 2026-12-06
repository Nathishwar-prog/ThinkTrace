import "server-only";
import manifest from "@/generated/manifest.json";
import questionData from "@/generated/questions.json";
import { type Entry, type Question } from "@thinktrace/content-engine";
import { modules } from "@thinktrace/curriculum";
export type PublishedEntry = Omit<Entry, "body"> & { path: string };
export const content = manifest as PublishedEntry[];
export const questions = questionData as Question[];
export const publishedLessons = content
  .filter((e) => e.kind === "lesson")
  .sort((a, b) => {
    const am = "moduleId" in a.meta ? a.meta.moduleId : "";
    const bm = "moduleId" in b.meta ? b.meta.moduleId : "";
    return (
      (modules.find((m) => m.id === am)?.displayOrder ?? 0) -
        (modules.find((m) => m.id === bm)?.displayOrder ?? 0) ||
      a.meta.order - b.meta.order
    );
  });
export const findContent = (id: string) =>
  content.find((e) => e.meta.id === id);
export const moduleLessons = (id: string) =>
  publishedLessons
    .filter((e) => "moduleId" in e.meta && e.meta.moduleId === id)
    .sort((a, b) => a.meta.order - b.meta.order);
export const availableModules = modules.filter(
  (m) => moduleLessons(m.id).length >= 4,
);

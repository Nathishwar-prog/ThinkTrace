"use client";
import Link from "next/link";
import { useState, useRef } from "react";
import { Card, Badge, Input } from "@thinktrace/ui";
export type CourseCard = {
  id: string;
  slug: string;
  title: string;
  description: string;
  levelId: string;
  difficulty: string;
  count: number;
  minutes: number;
  completed: number;
  started: boolean;
  prerequisites: string[];
};
export function CourseLibrary({ courses }: { courses: CourseCard[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [availability, setAvailability] = useState("");
  const [completion, setCompletion] = useState("");
  const shown = courses.filter(
    (c) =>
      (!query ||
        (c.title + " " + c.description)
          .toLowerCase()
          .includes(query.toLowerCase())) &&
      (!level || c.levelId === level) &&
      (!difficulty || c.difficulty === difficulty) &&
      (!availability ||
        (availability === "available" ? c.count > 0 : c.count === 0)) &&
      (!completion ||
        (completion === "completed"
          ? c.count > 0 && c.completed === c.count
          : completion === "in-progress"
            ? c.started && c.completed < c.count
            : !c.started)),
  );
  return (
    <>
      <div className="course-filters">
        <label>
          Search courses
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Arrays, searching, patterns…"
          />
        </label>
        <label>
          Level
          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="">All levels</option>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={`level-${n}`}>
                Level {n}
              </option>
            ))}
          </select>
        </label>
        <label>
          Difficulty
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="">All difficulties</option>
            {["BEGINNER", "INTERMEDIATE", "ADVANCED"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <label>
          Availability
          <select
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
          >
            <option value="">All modules</option>
            <option value="available">Available</option>
            <option value="planned">Planned</option>
          </select>
        </label>
        <label>
          Progress
          <select
            value={completion}
            onChange={(e) => setCompletion(e.target.value)}
          >
            <option value="">All progress</option>
            <option value="not-started">Not started</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>
      </div>
      <p className="small-text" role="status">
        {shown.length} modules
      </p>
      <div className="course-grid">
        {shown.map((c) => (
          <Card key={c.id}>
            <div className="split">
              <Badge>{c.count ? "Available" : "Planned"}</Badge>
              <span className="small-text">
                {c.levelId.replace("level-", "Level ")}
              </span>
            </div>
            <h2>{c.title}</h2>
            <p>{c.description}</p>
            <p className="small-text">
              {c.difficulty.toLowerCase()}
              {c.count
                ? ` · ${c.count} lessons · ${c.minutes} min`
                : " · Future curriculum"}
            </p>
            {c.count ? (
              <>
                <progress
                  value={c.completed}
                  max={c.count}
                  aria-label={`${c.title} progress`}
                />
                <p className="small-text">
                  {c.completed}/{c.count} lessons completed
                </p>
                <Link className="text-link" href={`/learn/${c.slug}`}>
                  {c.started ? "Resume module" : "Explore module"} →
                </Link>
              </>
            ) : (
              <p className="small-text">Not yet published.</p>
            )}
          </Card>
        ))}
      </div>
      {!shown.length && (
        <p>No modules match these filters. Clear a filter to explore more.</p>
      )}
    </>
  );
}
export function ContentSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<
    {
      id: string;
      title: string;
      description: string;
      path: string;
      kind: string;
    }[]
  >([]);
  const [state, setState] = useState("");
  const searchSequence = useRef(0);
  async function search(value: string) {
    const sequence = ++searchSequence.current;
    setQuery(value);
    if (!value.trim()) {
      setResults([]);
      setState("");
      return;
    }
    setState("Searching…");
    try {
      const r = await fetch(`/api/search?q=${encodeURIComponent(value)}`);
      if (!r.ok) throw new Error();
      const data = await r.json();
      if (sequence !== searchSequence.current) return;
      setResults(data.data);
      setState(
        data.data.length
          ? `${data.data.length} results`
          : "No results. Try a broader concept.",
      );
    } catch {
      if (sequence === searchSequence.current)
        setState("Search unavailable. Please try again.");
    }
  }
  return (
    <section className="content-search">
      <label>
        Search lessons and documentation
        <Input
          value={query}
          onChange={(e) => search(e.target.value)}
          placeholder="Binary search, hash map, O(n)…"
          maxLength={100}
        />
      </label>
      <p role="status">
        {state ||
          "Search published explanations, headings and reference material."}
      </p>
      <ul>
        {results.map((r) => (
          <li key={r.id}>
            <Link href={r.path}>
              <span className="eyebrow">{r.kind}</span>
              <strong>{r.title}</strong>
              <span>{r.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

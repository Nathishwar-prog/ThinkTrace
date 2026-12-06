"use client";
import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Level, Module } from "@thinktrace/curriculum";
import {
  Accordion,
  Badge,
  Button,
  Dialog,
  EmptyState,
  Input,
  Select,
} from "@thinktrace/ui";
import { label } from "@thinktrace/shared";
export function Roadmap({
  levels,
  modules,
}: {
  levels: Level[];
  modules: Module[];
}) {
  const params = useSearchParams();
  const [q, setQ] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [level, setLevel] = useState(params.get("level") || "all");
  const [selected, setSelected] = useState<Module | null>(null);
  const matches = modules.filter(
    (m) =>
      (!q ||
        `${m.title} ${m.description}`
          .toLowerCase()
          .includes(q.toLowerCase())) &&
      (level === "all" || m.levelId === level) &&
      (difficulty === "all" || m.difficulty === difficulty) &&
      (availability === "all" || m.releaseStatus === availability),
  );
  return (
    <>
      <div className="roadmap-filters">
        <Input
          aria-label="Search curriculum"
          placeholder="Search modules or concepts…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <Select
          aria-label="Curriculum level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option value="all">All levels</option>
          {levels.map((l) => (
            <option key={l.id} value={l.id}>
              Level {l.displayOrder}
            </option>
          ))}
        </Select>
        <Select
          aria-label="Difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="all">All difficulties</option>
          {["BEGINNER", "INTERMEDIATE", "ADVANCED"].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </Select>
        <Select
          aria-label="Availability"
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
        >
          <option value="all">All availability</option>
          <option value="PLANNED">Planned</option>
          <option value="AVAILABLE">Available</option>
        </Select>
        <Button
          variant="ghost"
          onClick={() => {
            setQ("");
            setDifficulty("all");
            setAvailability("all");
            setLevel("all");
          }}
        >
          Clear filters
        </Button>
      </div>
      <p className="muted" aria-live="polite">
        {matches.length} of {modules.length} modules · Available courses and
        planned curriculum.
      </p>
      {matches.length === 0 ? (
        <EmptyState title="No matching modules">
          <p>Try another search or clear your filters.</p>
        </EmptyState>
      ) : (
        <Accordion
          items={levels
            .filter((l) => matches.some((m) => m.levelId === l.id))
            .map((l) => ({
              id: l.id,
              title: (
                <span>
                  <span className="mono accent">0{l.displayOrder}</span>{" "}
                  {l.title}{" "}
                  <span className="muted small-text">
                    {matches.filter((m) => m.levelId === l.id).length} modules
                  </span>
                </span>
              ),
              content: (
                <div className="module-grid">
                  {matches
                    .filter((m) => m.levelId === l.id)
                    .map((m) => (
                      <button
                        className="module-card"
                        key={m.id}
                        onClick={() => setSelected(m)}
                      >
                        <div className="split">
                          <span className="mono muted">
                            {String(m.displayOrder).padStart(2, "0")}
                          </span>
                          <Badge>{label(m.releaseStatus)}</Badge>
                        </div>
                        <h3>{m.title}</h3>
                        <p>{m.description}</p>
                        {!!m.lessonCount && (
                          <p className="small-text">
                            {m.completedLessons ?? 0}/{m.lessonCount} lessons
                            completed · {m.estimatedMinutes} min
                          </p>
                        )}
                        <span className="small-text accent">
                          {label(m.difficulty)} · View details ↗
                        </span>
                      </button>
                    ))}
                </div>
              ),
            }))}
        />
      )}
      <Dialog
        title={selected?.title || "Module details"}
        description="Curriculum planning information"
        open={!!selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        {selected && (
          <>
            <Badge>{label(selected.releaseStatus)}</Badge>
            {selected.releaseStatus === "AVAILABLE" && (
              <p>
                <Link
                  className="button primary"
                  href={`/learn/${selected.slug}`}
                >
                  Start or resume learning →
                </Link>
              </p>
            )}
            <p>{selected.description}</p>
            <h3>Recommended prerequisites</h3>
            {selected.prerequisites.length ? (
              <ul>
                {selected.prerequisites.map((id) => (
                  <li key={id}>{modules.find((m) => m.id === id)?.title}</li>
                ))}
              </ul>
            ) : (
              <p>No prerequisites. Start here.</p>
            )}
            <p className="muted">
              These connections guide your learning; they do not lock topics.
              Available modules link to published lessons; planned topics remain
              upcoming.
            </p>
          </>
        )}
      </Dialog>
    </>
  );
}

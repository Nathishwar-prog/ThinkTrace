"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button, Sheet } from "@thinktrace/ui";
import { mutate } from "@/lib/client-api";
export function LessonWorkspace({
  id,
  headings,
  navigation,
  children,
  position,
}: {
  id?: string;
  headings: { id: string; title: string }[];
  navigation: {
    title: string;
    path: string;
    completed: boolean;
    current: boolean;
  }[];
  children: ReactNode;
  position?: { headingId: string | null; scrollPosition: number };
}) {
  const [focus, setFocus] = useState(false);
  const [active, setActive] = useState("");
  const [percent, setPercent] = useState(0);
  const [message, setMessage] = useState("");
  const lastSave = useRef(0);
  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    mutate("/api/learning", { action: "start", id }, "POST").catch(() => {
      if (!cancelled)
        setMessage("Could not record lesson start. Reload to retry.");
    });
    return () => {
      cancelled = true;
    };
  }, [id]);
  useEffect(() => {
    if (position?.headingId && !window.location.hash)
      document.getElementById(position.headingId)?.scrollIntoView();
    const observe = () => {
      const scroll = document.documentElement;
      const value = Math.round(
        (100 * scroll.scrollTop) /
          Math.max(1, scroll.scrollHeight - scroll.clientHeight),
      );
      setPercent(Math.max(0, Math.min(100, value)));
      const current = headings
        .filter(
          (h) =>
            (document.getElementById(h.id)?.getBoundingClientRect().top ??
              Infinity) < 160,
        )
        .at(-1);
      setActive(current?.id ?? headings[0]?.id ?? "");
      if (id && Date.now() - lastSave.current > 15000) {
        lastSave.current = Date.now();
        mutate(
          "/api/learning",
          {
            action: "position",
            id,
            headingId: current?.id ?? null,
            position: Math.max(0, Math.min(100, value)),
          },
          "POST",
        ).catch(() =>
          setMessage(
            "Reading position could not be saved. Lesson completion is unaffected.",
          ),
        );
      }
    };
    window.addEventListener("scroll", observe, { passive: true });
    return () => window.removeEventListener("scroll", observe);
  }, [id, headings, position]);
  const nav = (
    <nav aria-label="Lesson navigation">
      <h3>In this module</h3>
      {navigation.map((n) => (
        <Link
          key={n.path}
          href={n.path}
          aria-current={n.current ? "page" : undefined}
        >
          {n.completed ? "✓ " : ""}
          {n.title}
        </Link>
      ))}
    </nav>
  );
  const toc = (
    <nav aria-label="On this page">
      <h3>On this page</h3>
      {headings.map((h) => (
        <a
          key={h.id}
          href={`#${h.id}`}
          aria-current={active === h.id ? "location" : undefined}
        >
          {h.title}
        </a>
      ))}
      <p className="small-text">
        Reading position {percent}% · Separate from completion
      </p>
      <progress max={100} value={percent} aria-label="Reading progress" />
    </nav>
  );
  return (
    <div className={`lesson-workspace ${focus ? "focus-reading" : ""}`}>
      <div className="lesson-tools">
        <Button
          variant="secondary"
          aria-pressed={focus}
          onClick={() => setFocus(!focus)}
        >
          {focus ? "Exit focus mode" : "Focus mode"}
        </Button>
        <span className="mobile-lesson-tools">
          <Sheet
            title="Lesson navigation"
            trigger={<Button variant="secondary">Lessons</Button>}
          >
            {nav}
          </Sheet>
          <Sheet
            title="On this page"
            trigger={<Button variant="secondary">Contents</Button>}
          >
            {toc}
          </Sheet>
        </span>
      </div>
      <aside className="lesson-left">{nav}</aside>
      <article className="lesson-prose">
        {message && <p role="status">{message}</p>}
        {children}
      </article>
      <aside className="lesson-right">{toc}</aside>
    </div>
  );
}

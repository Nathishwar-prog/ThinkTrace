"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@thinktrace/ui";
import { type SafeQuestion } from "@thinktrace/content-engine";
import { mutate } from "@/lib/client-api";
export function BookmarkButton({
  id,
  initial,
}: {
  id: string;
  initial: boolean;
}) {
  const [saved, setSaved] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <div>
      <Button
        variant="secondary"
        disabled={busy}
        aria-pressed={saved}
        onClick={async () => {
          setBusy(true);
          setError("");
          try {
            await mutate(
              "/api/learning",
              { action: "bookmark", id, saved: !saved },
              "POST",
            );
            setSaved(!saved);
          } catch (e) {
            setError((e as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        {busy ? "Saving…" : saved ? "Remove bookmark" : "Bookmark"}
      </Button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
export function KnowledgeCheck({
  question,
  passed = false,
}: {
  question: SafeQuestion;
  passed?: boolean;
}) {
  const [answer, setAnswer] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [hintCount, setHintCount] = useState(0);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [correct, setCorrect] = useState(passed);
  const [error, setError] = useState("");
  async function submit() {
    setBusy(true);
    setError("");
    try {
      const value =
        question.type === "multiple-selection"
          ? selected
          : question.type === "ordering" || question.type === "trace"
            ? answer.split(",").map((s) => s.trim())
            : answer;
      const result = await mutate(
        "/api/learning",
        {
          action: "attempt",
          id: question.lessonId,
          questionId: question.id,
          answer: value,
          requestId: crypto.randomUUID(),
          hintCount,
        },
        "POST",
      );
      setCorrect(result.correct);
      setFeedback(
        (result.correct ? "Correct. " : "Not yet. ") + result.explanation,
      );
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="knowledge-check" aria-labelledby={question.id}>
      <p className="eyebrow">
        {question.required ? "Required check" : "Practice check"} ·{" "}
        {question.type}
      </p>
      <h3 id={question.id}>{question.prompt}</h3>
      {question.options.length && question.type !== "ordering" ? (
        <fieldset disabled={busy}>
          <legend className="sr-only">Choose your answer</legend>
          {question.options.map((o) => (
            <label className="answer-option" key={o.id}>
              <input
                name={question.id}
                type={
                  question.type === "multiple-selection" ? "checkbox" : "radio"
                }
                checked={
                  question.type === "multiple-selection"
                    ? selected.includes(o.id)
                    : answer === o.id
                }
                onChange={() =>
                  question.type === "multiple-selection"
                    ? setSelected(
                        selected.includes(o.id)
                          ? selected.filter((x) => x !== o.id)
                          : [...selected, o.id],
                      )
                    : setAnswer(o.id)
                }
              />
              <span>{o.text}</span>
            </label>
          ))}
        </fieldset>
      ) : (
        <label>
          Your answer{" "}
          {question.type === "ordering" || question.type === "trace"
            ? "(comma-separated values in order)"
            : ""}
          <input
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            maxLength={500}
          />
          {question.type === "ordering" && (
            <span>
              {question.options.map((o) => `${o.id}: ${o.text}`).join("; ")}
            </span>
          )}
        </label>
      )}
      <div className="button-row">
        <Button disabled={busy} onClick={submit}>
          {busy ? "Checking…" : "Check answer"}
        </Button>
        <Button
          variant="ghost"
          disabled={hintCount === question.hints.length}
          onClick={() => setHintCount(hintCount + 1)}
        >
          Hint ({hintCount}/{question.hints.length})
        </Button>
      </div>
      {question.hints.slice(0, hintCount).map((h, i) => (
        <p key={i}>{h}</p>
      ))}
      {correct && (
        <p className="success-text">✓ Passed for this question version</p>
      )}
      <p role="status">{feedback}</p>
      {error && <p role="alert">{error} You can retry.</p>}
    </section>
  );
}
export function LessonControls({
  id,
  completed,
  versionUpdated,
}: {
  id: string;
  completed: boolean;
  versionUpdated: boolean;
}) {
  const [done, setDone] = useState(completed);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();
  return (
    <section className="teaching-panel">
      <h2>Finish this lesson</h2>
      <p>
        Completion records learning activities and knowledge checks, not
        independent coding mastery.
      </p>
      {versionUpdated && (
        <p>
          Updated material is available. Your historical completion is
          preserved; review the current checks to update it.
        </p>
      )}
      <Button
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          try {
            await mutate("/api/learning", { action: "complete", id }, "POST");
            setDone(true);
            setMessage("Lesson completed. Your progress is saved.");
            router.refresh();
          } catch (e) {
            setMessage((e as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        {busy ? "Saving…" : done ? "Review completion" : "Complete lesson"}
      </Button>
      <p role="status">{message}</p>
    </section>
  );
}
export type Note = {
  id: string;
  lessonId: string;
  title: string;
  body: string;
  headingId: string | null;
};
export function NoteEditor({
  lessonId,
  note,
  onSaved,
}: {
  lessonId: string;
  note?: Note;
  onSaved?: () => void;
}) {
  const [title, setTitle] = useState(note?.title ?? "");
  const [body, setBody] = useState(note?.body ?? "");
  const [saved, setSaved] = useState(note?.body ?? "");
  const [savedTitle, setSavedTitle] = useState(note?.title ?? "");
  const [noteId, setNoteId] = useState(note?.id);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [confirm, setConfirm] = useState(false);
  const dirty = body !== saved || title !== savedTitle;
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (dirty) {
        e.preventDefault();
      }
    };
    const navigate = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href]");
      if (
        dirty &&
        link &&
        !window.confirm("Leave this page and discard unsaved note changes?")
      ) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", handler);
    document.addEventListener("click", navigate, true);
    return () => {
      window.removeEventListener("beforeunload", handler);
      document.removeEventListener("click", navigate, true);
    };
  }, [dirty]);
  return (
    <section className="teaching-panel">
      <h3>{note ? "Edit note" : "Private lesson note"}</h3>
      <label>
        Note title
        <input
          maxLength={120}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>
      <label>
        Note text
        <textarea
          maxLength={4000}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={5}
        />
      </label>
      <p className="small-text">
        {body.length}/4000 characters · {dirty ? "Unsaved changes" : "Saved"} ·
        Plain text, visible only to you.
      </p>
      <div className="button-row">
        <Button
          disabled={busy || !body.trim()}
          onClick={async () => {
            setBusy(true);
            try {
              const row = await mutate(
                "/api/learning",
                {
                  action: "note-save",
                  id: lessonId,
                  noteId,
                  title,
                  body,
                  headingId:
                    note?.headingId ?? (window.location.hash.slice(1) || null),
                },
                "POST",
              );
              setSaved(body);
              setSavedTitle(title);
              setNoteId(row.id);
              setMessage("Note saved.");
              onSaved?.();
            } catch (e) {
              setMessage((e as Error).message);
            } finally {
              setBusy(false);
            }
          }}
        >
          Save note
        </Button>
        {noteId && (
          <Button variant="ghost" onClick={() => setConfirm(true)}>
            Delete note
          </Button>
        )}
      </div>
      {confirm && (
        <div role="alert">
          <p>Permanently delete this note?</p>
          <Button
            variant="destructive"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                await mutate(
                  "/api/learning",
                  { action: "note-delete", noteId },
                  "POST",
                );
                setBody("");
                setSaved("");
                setSavedTitle("");
                setTitle("");
                setNoteId(undefined);
                setConfirm(false);
                setMessage("Note deleted.");
                onSaved?.();
              } catch (e) {
                setMessage((e as Error).message);
              } finally {
                setBusy(false);
              }
            }}
          >
            Confirm deletion
          </Button>
          <Button variant="ghost" onClick={() => setConfirm(false)}>
            Cancel
          </Button>
        </div>
      )}
      <p role="status">{message}</p>
    </section>
  );
}

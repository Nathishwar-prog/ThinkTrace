"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import { Button } from "@thinktrace/ui";
import {
  windowSteps,
  pairSteps,
} from "../../../../packages/content-engine/src/demos";
const Language = createContext({
  language: "python",
  setLanguage: (_s: string) => {},
});
export function CodeLanguageProvider({
  initial,
  children,
}: {
  initial: string;
  children: ReactNode;
}) {
  const [language, setLanguage] = useState(initial);
  return (
    <Language.Provider value={{ language, setLanguage }}>
      {children}
    </Language.Provider>
  );
}
export function CodeTabs({
  variants,
}: {
  variants: Record<string, { code: string; html: string }>;
}) {
  const { language, setLanguage } = useContext(Language);
  const selected = variants[language] ? language : Object.keys(variants)[0];
  const [wrap, setWrap] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState("");
  return (
    <section
      className={`code-example ${wrap ? "code-wrap" : ""} ${expanded ? "code-expanded" : ""}`}
      aria-label="Programming implementation"
    >
      <div className="code-toolbar">
        <div role="group" aria-label="Code language">
          {Object.keys(variants).map((lang) => (
            <Button
              variant="ghost"
              key={lang}
              aria-pressed={selected === lang}
              onClick={() => setLanguage(lang)}
            >
              {
                (
                  {
                    java: "Java",
                    python: "Python",
                    cpp: "C++",
                    javascript: "JavaScript",
                  } as Record<string, string>
                )[lang]
              }
            </Button>
          ))}
        </div>
        <Button
          variant="ghost"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(variants[selected].code);
              setCopied("Copied");
            } catch {
              setCopied("Copy failed; select the code manually.");
            }
          }}
        >
          Copy code
        </Button>
      </div>
      <div
        className="code-scroll"
        tabIndex={0}
        aria-label={`${selected} source code`}
        dangerouslySetInnerHTML={{ __html: variants[selected].html }}
      />
      <div className="code-toolbar">
        <label>
          <input
            type="checkbox"
            checked={wrap}
            onChange={(e) => setWrap(e.target.checked)}
          />{" "}
          Wrap lines
        </label>
        <Button variant="ghost" onClick={() => setExpanded(!expanded)}>
          {expanded ? "Collapse code" : "Expand code"}
        </Button>
        <span role="status">{copied}</span>
      </div>
    </section>
  );
}
export function ProgressiveHint({ hints }: { hints: string[] }) {
  const [count, setCount] = useState(0);
  return (
    <div className="teaching-panel">
      <h3>Think it through</h3>
      <ol>
        {hints.slice(0, count).map((h, i) => (
          <li key={i}>{h}</li>
        ))}
      </ol>
      <Button
        variant="secondary"
        disabled={count === hints.length}
        onClick={() => setCount(count + 1)}
      >
        Reveal next hint ({count}/{hints.length})
      </Button>
    </div>
  );
}
export function RevealSolution({
  title = "Reveal explanation",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <details className="teaching-panel">
      <summary>{title}</summary>
      {children}
    </details>
  );
}
export function ArrayDiagram({
  values = [2, 1, 5, 1, 3, 2],
  active = [],
}: {
  values?: number[];
  active?: number[];
}) {
  return (
    <ol className="array-diagram" aria-label="Array values and indices">
      {values.map((v, i) => (
        <li key={i} className={active.includes(i) ? "selected" : ""}>
          <small>index {i}</small>
          <strong>{v}</strong>
          {active.includes(i) && <small>active</small>}
        </li>
      ))}
    </ol>
  );
}
export function Demo({ kind }: { kind: string }) {
  const [input, setInput] = useState(
    kind === "pointers" ? "1,2,4,7,11" : "2,1,5,1,3,2",
  );
  const [step, setStep] = useState(0);
  const [size, setSize] = useState(3);
  const [n, setN] = useState(16);
  const values = input.split(",").map((v) => Number(v.trim()));
  const valid =
    values.length > 0 &&
    values.length <= 12 &&
    input.split(",").every((v) => /^-?\d+$/.test(v.trim())) &&
    values.every((v) => Number.isSafeInteger(v) && Math.abs(v) <= 100);
  let error = "";
  let active: number[] = [];
  let description = "";
  let max = 0;
  if (valid) {
    if (kind === "window") {
      try {
        const rows = windowSteps(values, size);
        max = rows.length - 1;
        const row = rows[Math.min(step, max)];
        active = values
          .map((_, i) => i)
          .filter((i) => i >= row.left && i <= row.right);
        description = `Window ${row.left}–${row.right}: sum ${row.sum}. Outgoing ${row.outgoing ?? "none"}; incoming ${row.incoming ?? "none"}.`;
      } catch {
        error = "Choose a window size from 1 through the array length.";
      }
    } else if (kind === "pointers") {
      try {
        const rows = pairSteps(values, 9);
        max = Math.max(0, rows.length - 1);
        const row = rows[Math.min(step, max)];
        if (row) {
          active = [row.left, row.right];
          description = `Left ${row.left}, right ${row.right}, sum ${row.sum}. ${row.reason}. Target 9.`;
        } else description = "At least two elements are needed for a pair.";
      } catch {
        error = "Pair-sum input must be sorted.";
      }
    } else if (kind === "frequency") {
      max = values.length;
      const counts = new Map<number, number>();
      values
        .slice(0, Math.min(step, max))
        .forEach((x) => counts.set(x, (counts.get(x) ?? 0) + 1));
      description = `Processed ${Math.min(step, max)} values. Counts: ${[...counts].map(([v, c]) => `${v}: ${c}`).join(", ") || "empty"}.`;
      active = step ? [Math.min(step, values.length) - 1] : [];
    } else {
      max = values.length - 1;
      const i = Math.min(step, max);
      active = [i];
      description = `Index ${i} contains ${values[i]}. ${kind === "traversal" ? `Visits so far: ${i + 1}.` : `Valid indices: 0 through ${max}.`}`;
    }
  } else error = "Enter 1–12 comma-separated integers between -100 and 100.";
  if (kind === "complexity")
    return (
      <section className="teaching-panel">
        <h3>Complexity growth explorer</h3>
        <label>
          Input size n{" "}
          <input
            type="range"
            min="2"
            max="100"
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
          />
        </label>
        <p>n = {n}. Theoretical growth values, not measured execution times.</p>
        <table>
          <thead>
            <tr>
              <th>Function</th>
              <th>Value</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["1", 1],
              ["log₂ n", Math.log2(n)],
              ["n", n],
              ["n log₂ n", n * Math.log2(n)],
              ["n²", n * n],
            ].map(([f, v]) => (
              <tr key={f}>
                <th>{f}</th>
                <td>{Number(v).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    );
  return (
    <section className="teaching-panel">
      <h3>
        {kind === "window"
          ? "Rolling window"
          : kind === "pointers"
            ? "Pair-sum pointers"
            : kind === "frequency"
              ? "Frequency counter"
              : kind === "index"
                ? "Array index explorer"
                : "Array traversal"}
      </h3>
      <label>
        Array input
        <input
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setStep(0);
          }}
          maxLength={80}
        />
      </label>
      {kind === "window" && (
        <label>
          Window size
          <input
            type="number"
            min="1"
            max="12"
            value={size}
            onChange={(e) => {
              setSize(Number(e.target.value));
              setStep(0);
            }}
          />
        </label>
      )}
      {error ? (
        <p role="alert">{error}</p>
      ) : (
        <>
          <ArrayDiagram values={values} active={active} />
          <p aria-live="polite">{description}</p>
          <div className="button-row">
            <Button
              variant="secondary"
              disabled={step === 0}
              onClick={() => setStep(step - 1)}
            >
              Previous step
            </Button>
            <Button
              variant="secondary"
              disabled={step >= max}
              onClick={() => setStep(step + 1)}
            >
              Next step
            </Button>
            <Button variant="ghost" onClick={() => setStep(0)}>
              Reset
            </Button>
          </div>
        </>
      )}
    </section>
  );
}
export function DryRunTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: string[][];
}) {
  const [step, setStep] = useState(1);
  return (
    <div className="teaching-panel">
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, step).map((r, i) => (
              <tr key={i}>
                {r.map((v, j) => (
                  <td key={j}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Button
        variant="secondary"
        onClick={() => setStep(Math.min(rows.length, step + 1))}
        disabled={step === rows.length}
      >
        Reveal next row
      </Button>
      <Button variant="ghost" onClick={() => setStep(1)}>
        Reset trace
      </Button>
    </div>
  );
}

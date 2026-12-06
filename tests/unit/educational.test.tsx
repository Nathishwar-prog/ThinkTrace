import { it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import {
  CodeLanguageProvider,
  CodeTabs,
  Demo,
  ProgressiveHint,
  RevealSolution,
  DryRunTable,
} from "../../apps/web/components/learning/educational";
import {
  KnowledgeCheck,
  BookmarkButton,
  NoteEditor,
} from "../../apps/web/components/learning/actions";
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
it("switches code languages and copies the selected implementation", async () => {
  const copy = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText: copy },
  });
  render(
    <CodeLanguageProvider initial="python">
      <CodeTabs
        variants={{
          python: { code: "print(1)", html: "<pre>print(1)</pre>" },
          java: {
            code: "System.out.println(1);",
            html: "<pre>System.out.println(1);</pre>",
          },
        }}
      />
    </CodeLanguageProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Java" }));
  expect(screen.getByText("System.out.println(1);")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Copy code" }));
  await waitFor(() =>
    expect(copy).toHaveBeenCalledWith("System.out.println(1);"),
  );
  expect(await screen.findByText("Copied")).toBeVisible();
});
it("reveals hints progressively and keeps solutions closed initially", () => {
  render(
    <>
      <ProgressiveHint hints={["First direction", "Second insight"]} />
      <RevealSolution>Full explanation</RevealSolution>
    </>,
  );
  expect(screen.queryByText("First direction")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: /Reveal next hint/ }));
  expect(screen.getByText("First direction")).toBeVisible();
  expect(screen.queryByText("Second insight")).toBeNull();
  expect(
    screen.getByText("Full explanation").closest("details"),
  ).not.toHaveAttribute("open");
});
it("generates real window transitions and validates input", () => {
  render(<Demo kind="window" />);
  expect(screen.getByText(/sum 8/)).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Next step" }));
  expect(screen.getByText(/sum 7/)).toBeVisible();
  fireEvent.change(screen.getByLabelText("Window size"), {
    target: { value: "0" },
  });
  expect(screen.getByRole("alert")).toHaveTextContent(/window size/);
});
it("supports keyboard-friendly trace reveal", () => {
  render(
    <DryRunTable
      columns={["i", "sum"]}
      rows={[
        ["0", "2"],
        ["1", "3"],
      ]}
    />,
  );
  expect(screen.queryByText("3")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Reveal next row" }));
  expect(screen.getByText("3")).toBeVisible();
});
it("shows knowledge check failure without falsely passing", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ error: { message: "Network unavailable" } }),
    }),
  );
  render(
    <KnowledgeCheck
      question={{
        id: "q",
        lessonId: "l",
        type: "numeric",
        prompt: "What is the next sum?",
        options: [],
        hints: [],
        required: true,
        version: 1,
      }}
    />,
  );
  fireEvent.change(screen.getByLabelText(/Your answer/), {
    target: { value: "8" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Check answer" }));
  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Network unavailable",
  );
  expect(screen.queryByText(/Passed for/)).toBeNull();
  vi.unstubAllGlobals();
});
it("retains bookmark state when saving fails", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ error: { message: "Save failed" } }),
    }),
  );
  render(<BookmarkButton id="lesson" initial={false} />);
  fireEvent.click(screen.getByRole("button", { name: "Bookmark" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("Save failed");
  expect(screen.getByRole("button", { name: "Bookmark" })).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  vi.unstubAllGlobals();
});
it("preserves unsaved note text after a save error", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ error: { message: "Try later" } }),
    }),
  );
  render(<NoteEditor lessonId="lesson" />);
  fireEvent.change(screen.getByLabelText("Note text"), {
    target: { value: "Keep my reasoning" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Save note" }));
  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent("Try later"),
  );
  expect(screen.getByLabelText("Note text")).toHaveValue("Keep my reasoning");
  expect(screen.getByText(/Unsaved changes/)).toBeVisible();
  vi.unstubAllGlobals();
});

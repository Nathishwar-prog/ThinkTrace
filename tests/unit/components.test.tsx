import React from "react";
import { it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PasswordInput, EmptyState, ErrorState } from "@thinktrace/ui";
import { Roadmap } from "../../apps/web/components/roadmap";
import { levels, modules } from "@thinktrace/curriculum";
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));
it("toggles password visibility without changing the value", () => {
  render(<PasswordInput aria-label="Password" defaultValue="passphrase" />);
  const input = screen.getByLabelText("Password");
  expect(input).toHaveAttribute("type", "password");
  fireEvent.click(screen.getByLabelText("Show password"));
  expect(input).toHaveAttribute("type", "text");
  expect(input).toHaveValue("passphrase");
});
it("renders an empty state and a working retry", () => {
  const retry = vi.fn();
  render(
    <>
      <EmptyState title="No activity" />
      <ErrorState retry={retry} />
    </>,
  );
  expect(screen.getByText("No activity")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Try again" }));
  expect(retry).toHaveBeenCalledOnce();
});
it("filters curriculum, opens details, and clears filters", () => {
  render(<Roadmap levels={levels} modules={modules} />);
  fireEvent.change(screen.getByLabelText("Search curriculum"), {
    target: { value: "binary search patterns" },
  });
  expect(
    screen.getByText(
      "1 of 40 modules · Curriculum metadata only. Lessons are planned.",
    ),
  ).toBeVisible();
  fireEvent.click(
    screen.getByRole("button", { name: /Binary Search Patterns/ }),
  );
  expect(screen.getByRole("dialog")).toBeVisible();
  expect(screen.getByText("Recommended prerequisites")).toBeVisible();
  fireEvent.click(screen.getByLabelText("Close dialog"));
  fireEvent.change(screen.getByLabelText("Availability"), {
    target: { value: "AVAILABLE" },
  });
  expect(screen.getByText("No matching modules")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(
    screen.getByText(
      "40 of 40 modules · Curriculum metadata only. Lessons are planned.",
    ),
  ).toBeVisible();
});

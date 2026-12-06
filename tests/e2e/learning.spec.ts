import {
  test,
  expect,
  type Page,
  type APIRequestContext,
} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";
import { createDatabase, user } from "@thinktrace/database";
import { eq } from "drizzle-orm";
const password = "Course learning passphrase 2026!";
const email = `course-${Date.now()}@example.test`;
async function emailLink(
  request: APIRequestContext,
  to: string,
  kind: "verify" | "reset",
) {
  let id = "";
  await expect
    .poll(
      async () => {
        const data = await (
          await request.get("http://127.0.0.1:8025/api/v1/messages")
        ).json();
        const found = data.messages.find(
          (m: { To: { Address: string }[]; Subject: string; ID: string }) =>
            m.To.some((t) => t.Address === to) &&
            m.Subject.toLowerCase().includes(
              kind === "verify" ? "verify" : "reset",
            ),
        );
        id = found?.ID || "";
        return Boolean(id);
      },
      { timeout: 15000 },
    )
    .toBe(true);
  const message = await (
    await request.get(`http://127.0.0.1:8025/api/v1/message/${id}`)
  ).json();
  const link = String(message.Text).match(/http:\/\/localhost:3000\/[^\s]+/);
  expect(link).not.toBeNull();
  return link![0];
}
async function signIn(page: Page, to = email, pass = password) {
  await page.goto("/sign-in");
  await page.getByLabel("Email address", { exact: true }).fill(to);
  await page.getByLabel("Password", { exact: true }).fill(pass);
  // Exercise the production limiter instead of disabling it for repeated test logins.
  for (let attempt = 0; attempt < 2; attempt++) {
    const [response] = await Promise.all([
      page.waitForResponse(
        (response) =>
          response.url().endsWith("/api/auth/sign-in/email") &&
          response.request().method() === "POST",
      ),
      page.getByRole("button", { name: "Sign in", exact: true }).click(),
    ]);
    if (response.status() !== 429) {
      expect(response.ok()).toBe(true);
      return;
    }
    const retrySeconds = Number(
      response.headers()["x-retry-after"] ||
        response.headers()["retry-after"] ||
        60,
    );
    expect(retrySeconds).toBeLessThanOrEqual(60);
    await new Promise((resolve) =>
      setTimeout(resolve, (retrySeconds + 1) * 1000),
    );
  }
  throw new Error(
    "Sign-in remains rate limited after the advertised retry window",
  );
}
async function noAxe(page: Page) {
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(result.violations).toEqual([]);
}
async function shot(page: Page, name: string) {
  if ((await page.getByRole("dialog").count()) === 0)
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
  await expect(
    page.getByRole("status", { name: "Loading", exact: true }),
  ).toHaveCount(0);
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement)
      document.activeElement.blur();
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.evaluate(() => document.fonts.ready);

  await mkdir("docs/artifacts", { recursive: true });
  await page.screenshot({
    path: `docs/artifacts/phase2-${name}.png`,
    fullPage: true,
    animations: "disabled",
  });
}
test("complete course, reference and private learning journey", async ({
  page,
  request,
  browser,
}) => {
  test.setTimeout(300000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/sign-up");
  await page.getByLabel("Full name").fill("Course Learner");
  await page.getByLabel("Email address", { exact: true }).fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByLabel("Confirm password").fill(password);
  await page
    .getByRole("button", { name: "Create account", exact: true })
    .click();
  await expect(page).toHaveURL(/verify-email/);
  await page.goto(await emailLink(request, email, "verify"));
  await expect(page).toHaveURL(/onboarding/);
  await page.getByLabel("Basic programming knowledge").check();
  await page.getByRole("button", { name: "Next step" }).click();
  await page.getByLabel("Technical Interviews").check();
  await page.getByRole("button", { name: "Next step" }).click();
  await page.getByLabel("Python", { exact: true }).check();
  await page.getByRole("button", { name: "Next step" }).click();
  await page.getByRole("button", { name: "Next step" }).click();
  await page.getByRole("button", { name: "Complete onboarding" }).click();
  await expect(page).toHaveURL(/dashboard/);
  await page
    .getByRole("navigation", { name: "Workspace navigation" })
    .getByRole("link", { name: "Courses", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Your course library" }),
  ).toBeVisible();
  await noAxe(page);
  await shot(page, "course-library");
  await page.goto("/learn/arrays");
  await expect(
    page.getByRole("heading", { name: "Arrays", exact: true }),
  ).toBeVisible();
  await shot(page, "module");
  await page.getByRole("link", { name: "Start learning", exact: true }).click();
  await expect(page).toHaveURL(/array-fundamentals/);
  await page
    .getByRole("button", { name: "Complete lesson", exact: true })
    .click();
  await expect(
    page.getByText("Pass all required current-version knowledge checks first."),
  ).toBeVisible();
  const checks = page.locator(".knowledge-check");
  await checks.nth(0).getByLabel("Your answer", { exact: false }).fill("999");
  await checks.nth(0).getByRole("button", { name: "Check answer" }).click();
  await expect(checks.nth(0).getByRole("status")).toContainText("Not yet");
  await checks.nth(0).getByLabel("Your answer", { exact: false }).fill("19");
  await checks.nth(0).getByRole("button", { name: "Check answer" }).click();
  await expect(
    checks.nth(0).getByText("✓ Passed for this question version"),
  ).toBeVisible();
  await checks.nth(1).getByRole("radio").first().check();
  await checks.nth(1).getByRole("button", { name: "Check answer" }).click();
  await expect(
    checks.nth(1).getByText("✓ Passed for this question version"),
  ).toBeVisible();
  await checks.nth(2).getByRole("checkbox").nth(0).check();
  await checks.nth(2).getByRole("checkbox").nth(1).check();
  await checks.nth(2).getByRole("button", { name: "Check answer" }).click();
  await expect(
    checks.nth(2).getByText("✓ Passed for this question version"),
  ).toBeVisible();
  await shot(page, "knowledge-check");
  await page
    .getByRole("button", { name: "Complete lesson", exact: true })
    .click();
  await expect(
    page.getByText("Lesson completed. Your progress is saved."),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Review completion" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Bookmark", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Remove bookmark" }),
  ).toBeVisible();
  await page.getByLabel("Note title").fill("Index invariant");
  await page
    .getByLabel("Note text")
    .fill("Indices run from zero to n minus one.");
  await page.getByRole("button", { name: "Save note" }).click();
  await expect(page.getByText("Note saved.")).toBeVisible();
  await page.goto("/notes");
  await expect(page.getByLabel("Note text")).toHaveValue(
    "Indices run from zero to n minus one.",
  );
  await page
    .getByLabel("Note text")
    .fill("Updated: validate bounds before indexing.");
  await page.getByRole("button", { name: "Save note" }).click();
  await expect(page.getByText("Note saved.")).toBeVisible();
  await shot(page, "notes");
  const snapshot = await (await page.request.get("/api/learning")).json();
  const noteId = snapshot.data.notes[0].id;
  expect(snapshot.data.completed).toContain("arrays-array-fundamentals");
  const other = await browser.newContext();
  const otherPage = await other.newPage();
  const otherEmail = `other-${Date.now()}@example.test`;
  const signup = await other.request.post("/api/auth/sign-up/email", {
    headers: { origin: "http://localhost:3000" },
    data: {
      name: "Other Learner",
      callbackURL: "/dashboard",
      email: otherEmail,
      password,
    },
  });
  expect(signup.ok()).toBe(true);
  await otherPage.goto(await emailLink(request, otherEmail, "verify"));
  await expect(otherPage).toHaveURL(/onboarding/);
  const onboard = await other.request.post("/api/onboarding/complete", {
    headers: { origin: "http://localhost:3000" },
    data: {
      experienceLevel: "BASIC",
      primaryLanguage: "PYTHON",
      learningGoal: "LEARN_DSA",
      dailyStudyMinutes: 30,
      weeklyStudyDays: 5,
      timezone: "UTC",
    },
  });
  expect(onboard.ok()).toBe(true);
  const forbidden = await other.request.post("/api/learning", {
    headers: { origin: "http://localhost:3000" },
    data: { action: "note-delete", noteId },
  });
  expect(forbidden.status()).toBe(404);
  expect(
    (await (await other.request.get("/api/learning")).json()).data.notes,
  ).toEqual([]);
  await other.close();
  await page.getByRole("button", { name: "Delete note" }).click();
  await page.getByRole("button", { name: "Confirm deletion" }).click();
  await expect(
    page.getByText("No notes yet or no matches.", { exact: false }),
  ).toBeVisible();
  await page.goto("/learn/arrays/array-traversal");
  await page.getByRole("button", { name: "Java", exact: true }).click();
  await expect(page.locator(".code-scroll")).toContainText("System.out");
  await shot(page, "java");
  await page.getByRole("button", { name: "Python", exact: true }).click();
  await expect(page.locator(".code-scroll")).toContainText("print(total)");
  await shot(page, "python");
  await page.getByRole("button", { name: "Next step", exact: true }).click();
  await expect(
    page.getByText("Visits so far: 2.", { exact: false }),
  ).toBeVisible();
  await shot(page, "array-demo");
  await page.getByRole("button", { name: "Focus mode" }).click();
  await expect(
    page.getByRole("button", { name: "Exit focus mode" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Exit focus mode" }).click();
  await page.goto("/learn/complexity-analysis/loop-analysis");
  await expect(
    page.getByText("Complexity growth explorer", { exact: true }),
  ).toBeVisible();
  await expect(page.locator(".katex").first()).toBeVisible();
  await shot(page, "complexity");
  await page.goto("/docs");
  await shot(page, "docs-home");
  await page
    .getByLabel("Search lessons and documentation")
    .fill("binary search");
  await expect(
    page
      .locator(".content-search")
      .getByRole("link", { name: /Binary search/i })
      .first(),
  ).toBeVisible();
  await page
    .locator(".content-search")
    .getByRole("link", { name: /Binary search/i })
    .first()
    .click();
  await expect(page).toHaveURL(/binary/);
  await page.goto("/docs/searching/binary");
  await page.getByRole("button", { name: "Bookmark", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Remove bookmark" }),
  ).toBeVisible();
  await noAxe(page);
  await shot(page, "docs-article");
  await page.keyboard.press("Control+k");
  await page
    .getByRole("textbox", { name: "Search workspace" })
    .fill("sliding window");
  await expect(
    page
      .getByRole("dialog")
      .getByRole("link", { name: /Sliding window/i })
      .first(),
  ).toBeVisible();
  await shot(page, "search");
  await page.keyboard.press("Escape");
  await page.goto("/bookmarks");
  await expect(
    page.getByRole("heading", { name: "Binary search", exact: true }),
  ).toBeVisible();
  await shot(page, "bookmarks");
  await page
    .locator(".card")
    .filter({
      has: page.getByRole("heading", { name: "Binary search", exact: true }),
    })
    .getByRole("button", { name: "Remove bookmark" })
    .click();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Binary search", exact: true }),
  ).toHaveCount(0);
  await page.goto("/dashboard");
  await expect(
    page
      .locator(".card")
      .filter({ has: page.getByText("Lessons completed", { exact: true }) }),
  ).toContainText("1");
  await shot(page, "dashboard");
  await page.goto("/roadmap");
  await shot(page, "roadmap");
  for (const path of [
    "/learn/arrays/not-published",
    "/learn/linked-lists",
    "/learn/strings/array-fundamentals",
    "/docs/draft-secret",
  ]) {
    const response = await page.goto(path);
    // Next.js streamed notFound responses can have HTTP 200 after headers are sent.
    expect([200, 404]).toContain(response?.status());
    await expect(
      page.getByRole("heading", { name: "A different path starts here." }),
    ).toBeVisible();
    await expect(page.locator(".lesson-prose")).toHaveCount(0);
    await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
      "content",
      /noindex/,
    );
  }
  await page.goto("/learn/arrays/array-traversal");
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const theme of ["light", "dark"]) {
      await page.evaluate((t) => {
        document.documentElement.classList.toggle("dark", t === "dark");
      }, theme);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
      ).toBe(true);
      await shot(page, `lesson-${width}-${theme}`);
    }
    await noAxe(page);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Lessons", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(
    page.getByRole("button", { name: "Next step", exact: true }),
  ).toBeVisible();
  const signout = await page.request.post("/api/auth/sign-out", {
    headers: { origin: "http://localhost:3000" },
    data: {},
  });
  expect(signout.ok()).toBe(true);
  await signIn(page);
  await expect(page).toHaveURL(/dashboard/);
  await page.getByRole("link", { name: "Continue learning" }).click();
  await expect(page).toHaveURL(/\/learn\//);
  const connection = createDatabase(process.env.DATABASE_URL!);
  try {
    await connection.db
      .update(user)
      .set({ role: "admin" })
      .where(eq(user.email, email));
  } finally {
    await connection.sql.end();
  }
  await page.request.post("/api/auth/sign-out", {
    headers: { origin: "http://localhost:3000" },
    data: {},
  });
  await signIn(page);
  await page.goto("/admin/content");
  await expect(
    page.getByRole("heading", { name: "Content overview" }),
  ).toBeVisible();
  await shot(page, "admin-content");
  expect(errors).toEqual([]);
});

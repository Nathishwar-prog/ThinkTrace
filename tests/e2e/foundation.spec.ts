import {
  test,
  expect,
  type Page,
  type APIRequestContext,
} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { createDatabase, user, session } from "@thinktrace/database";
import { eq } from "drizzle-orm";
import { mkdir } from "node:fs/promises";
const password = "Think clearly with 4 words!";
const email = `learner-${Date.now()}@example.test`;
const updatedPassword = "Another thoughtful passphrase 2026!";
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
  await page.evaluate(() => {
    if (document.activeElement instanceof HTMLElement)
      document.activeElement.blur();
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.evaluate(() => document.fonts.ready);

  await mkdir("docs/artifacts", { recursive: true });
  await page.screenshot({
    path: `docs/artifacts/${name}.png`,
    fullPage: true,
    animations: "disabled",
  });
}
test.describe.serial("verified learner journey", () => {
  test.setTimeout(120000);
  test("registers through the UI and requires email verification", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Get started" }).click();
    await page.getByLabel("Full name").fill("Trace Learner");
    await page.getByLabel("Email address", { exact: true }).fill(email);
    await page.getByLabel("Password", { exact: true }).fill(password);
    await page.getByLabel("Confirm password", { exact: true }).fill(password);
    await page
      .getByRole("button", { name: "Create account", exact: true })
      .click();
    await expect(page).toHaveURL(/verify-email/);
    await page.getByLabel("Email address", { exact: true }).fill(email);
    await page
      .getByRole("button", { name: "Resend verification email" })
      .click();
    await expect(
      page.getByText(
        "If this account needs verification, a new link has been sent.",
      ),
    ).toBeVisible();
    await page.goto("/sign-in");
    await page.getByLabel("Email address", { exact: true }).fill(email);
    await page.getByLabel("Password", { exact: true }).fill(password);
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
    await expect(page).toHaveURL(/verify-email/);

    await noAxe(page);
  });
  test("verifies email, preserves onboarding draft and completes the plan", async ({
    page,
    request,
  }) => {
    await page.goto(await emailLink(request, email, "verify"));
    await expect(page).toHaveURL(/onboarding/);
    await page.getByLabel("Basic programming knowledge").check();
    await page.getByRole("button", { name: "Next step" }).click();
    await page.getByLabel("Technical Interviews").check();
    await page.reload();
    await expect(page.getByLabel("Basic programming knowledge")).toBeChecked();
    await page.getByRole("button", { name: "Next step" }).click();
    await expect(page.getByLabel("Technical Interviews")).toBeChecked();
    await page.getByRole("button", { name: "Next step" }).click();
    await page.getByLabel("JavaScript", { exact: true }).check();
    await page.getByRole("button", { name: "Next step" }).click();
    await page.getByLabel("Daily study minutes").selectOption("45");
    await page.getByRole("button", { name: "Next step" }).click();
    await noAxe(page);
    await shot(page, "onboarding");
    await page.getByRole("button", { name: "Complete onboarding" }).click();
    await expect(page).toHaveURL(/dashboard/);
    await expect(
      page.getByRole("heading", { name: "Welcome, Trace." }),
    ).toBeVisible();
  });
  test("persists sessions, profile, plan and appearance; blocks admin and role escalation", async ({
    page,
  }) => {
    await signIn(page);
    await expect(page).toHaveURL(/dashboard/);
    await page.reload();
    await expect(
      page.getByRole("heading", { name: "Welcome, Trace." }),
    ).toBeVisible();
    await noAxe(page);
    await shot(page, "dashboard-light");
    await page.goto("/profile");
    await page.getByLabel("Display name").fill("Thoughtful Learner");
    await page
      .getByLabel("Username", { exact: true })
      .fill("trace_" + Date.now());
    await page
      .getByLabel("Bio", { exact: true })
      .fill("Learning to reason, one step at a time.");
    await page.getByRole("button", { name: "Save profile" }).click();
    await expect(
      page.getByText("Profile saved", { exact: true }),
    ).toBeVisible();
    await page.reload();
    await expect(page.getByLabel("Display name")).toHaveValue(
      "Thoughtful Learner",
    );
    const escalated = await page.request.patch("/api/me/profile", {
      headers: { Origin: "http://localhost:3000" },
      data: { name: "Intruder", username: "intruder", bio: "", role: "admin" },
    });
    expect(escalated.status()).toBe(422);
    const csrf = await page.request.patch("/api/me/profile", {
      headers: { Origin: "https://evil.example" },
      data: { name: "Intruder", username: "intruder", bio: "" },
    });
    expect(csrf.status()).toBe(403);
    await page.goto("/admin");
    await expect(page).toHaveURL(/unauthorized/);
    await page.goto("/settings");
    await page.locator("#theme").selectOption("DARK");
    await page.locator("#motion").selectOption("REDUCED");
    await page.getByRole("button", { name: "Save preferences" }).click();
    await expect(
      page.getByText("Preferences saved", { exact: true }),
    ).toBeVisible();
    await page.reload();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.getByLabel("Daily study minutes").selectOption("60");
    await page.getByRole("button", { name: "Save learning plan" }).click();
    await expect(
      page.getByText("Learning plan saved", { exact: true }),
    ).toBeVisible();
    await page.reload();
    await expect(page.getByLabel("Daily study minutes")).toHaveValue("60");
    await noAxe(page);
    await shot(page, "settings-dark");
    await page.goto("/dashboard");
    await shot(page, "dashboard-dark");
    await Promise.all([
      page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname === "/api/me/preferences" &&
          response.request().method() === "PATCH" &&
          response.ok(),
      ),
      page.getByRole("button", { name: "Collapse sidebar" }).click(),
    ]);
    await page.reload();
    await expect(
      page.getByRole("button", { name: "Expand sidebar" }),
    ).toBeVisible();
    await Promise.all([
      page.waitForResponse(
        (response) =>
          new URL(response.url()).pathname === "/api/me/preferences" &&
          response.request().method() === "PATCH" &&
          response.ok(),
      ),
      page.getByRole("button", { name: "Expand sidebar" }).click(),
    ]);
    await page.keyboard.press("Control+k");
    await page
      .getByRole("textbox", { name: "Search workspace" })
      .fill("Arrays");
    await expect(
      page.getByRole("dialog").getByRole("link", { name: "Arrays" }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await page.setViewportSize({ width: 390, height: 844 });
    await page
      .getByRole("button", { name: "Open workspace navigation" })
      .click();
    await page
      .getByRole("dialog")
      .getByRole("link", { name: "Roadmap", exact: true })
      .click();
    await expect(page).toHaveURL(/roadmap/);
    await expect(page.getByRole("dialog")).not.toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await noAxe(page);
    await shot(page, "roadmap-mobile-dark");
    await page.setViewportSize({ width: 1280, height: 720 });

    await page.getByRole("button", { name: "Account menu" }).click();
    await page.getByRole("menuitem", { name: "Sign out", exact: true }).click();
    await expect(page).toHaveURL(/sign-in/);
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/sign-in/);
  });
  test("recovers password by email and invalidates existing sessions", async ({
    page,
    request,
  }) => {
    await signIn(page);
    await expect(page).toHaveURL(/dashboard/);
    await page.goto("/forgot-password");
    await page.getByLabel("Email address").fill(email);
    await page.getByRole("button", { name: "Send reset link" }).click();
    await expect(page.getByText(/If an account exists/)).toBeVisible();
    const link = await emailLink(request, email, "reset");
    await page.goto(link);
    await page
      .getByLabel("New password", { exact: true })
      .fill(updatedPassword);
    await page
      .getByLabel("Confirm new password", { exact: true })
      .fill(updatedPassword);
    await page.getByRole("button", { name: "Update password" }).click();
    await expect(
      page.getByText("Password updated. You can now sign in."),
    ).toBeVisible();
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/sign-in/);
    await signIn(page, email, updatedPassword);
    await expect(page).toHaveURL(/dashboard/);
    await page.goto(link);
    await page.getByLabel("New password", { exact: true }).fill(password);
    await page
      .getByLabel("Confirm new password", { exact: true })
      .fill(password);
    await page.getByRole("button", { name: "Update password" }).click();
    await expect(page.getByText(/invalid or expired/).first()).toBeVisible();
  });
  test("supports password changes and revokes other sessions", async ({
    browser,
    page,
  }) => {
    await signIn(page, email, updatedPassword);
    await expect(page).toHaveURL(/dashboard/);
    const other = await browser.newContext();
    const otherPage = await other.newPage();
    await signIn(otherPage, email, updatedPassword);
    await expect(otherPage).toHaveURL(/dashboard/);
    await page.goto("/settings");
    await page.getByRole("button", { name: "Revoke other sessions" }).click();
    await expect(
      page.getByText("Other sessions revoked", { exact: true }),
    ).toBeVisible();
    await otherPage.goto("/dashboard");
    await expect(otherPage).toHaveURL(/sign-in/);
    await page
      .getByLabel("Current password", { exact: true })
      .fill(updatedPassword);
    await page.getByLabel("New password", { exact: true }).fill(password);
    await page
      .getByLabel("Confirm new password", { exact: true })
      .fill(password);
    await page.getByRole("button", { name: "Change password" }).click();
    await expect(
      page.getByText("Password updated. Other sessions revoked."),
    ).toBeVisible();
    await other.close();
  });
  test("admin has safe live overview and paginated directory", async ({
    page,
  }) => {
    const { db, sql } = createDatabase(process.env.DATABASE_URL!);
    try {
      await db.update(user).set({ role: "admin" }).where(eq(user.email, email));
    } finally {
      await sql.end();
    }
    await signIn(page);
    await expect(page).toHaveURL(/dashboard/);
    await page.goto("/admin");
    await expect(
      page.getByRole("heading", { name: "Foundation overview" }),
    ).toBeVisible();
    await noAxe(page);
    await page.goto("/admin/users");
    await page.getByLabel("Search users").fill(email);
    await page.getByRole("button", { name: "Apply filters" }).click();
    await expect(
      page.getByRole("cell", { name: email, exact: true }),
    ).toBeVisible();
    await shot(page, "admin-users");
    await page.goto("/admin/curriculum");
    await expect(
      page.getByRole("main").getByText(/40 of 40 modules/),
    ).toBeVisible();
    const expiry = createDatabase(process.env.DATABASE_URL!);
    try {
      const [account] = await expiry.db
        .select({ id: user.id })
        .from(user)
        .where(eq(user.email, email));
      await expiry.db
        .update(session)
        .set({ expiresAt: new Date(0) })
        .where(eq(session.userId, account.id));
    } finally {
      await expiry.sql.end();
    }
    await page.goto("/admin");
    await expect(page).toHaveURL(/sign-in/);
  });
});
test("anonymous access, health, unsafe links and invalid tokens", async ({
  page,
  request,
}) => {
  for (const path of [
    "/dashboard",
    "/profile",
    "/settings",
    "/onboarding",
    "/admin",
    "/admin/users",
  ]) {
    await page.goto(path);
    await expect(page).toHaveURL(/sign-in/);
  }
  expect((await request.get("/api/me")).status()).toBe(401);
  expect(
    (
      await request.patch("/api/me/profile", { data: { role: "admin" } })
    ).status(),
  ).toBe(401);
  await page.goto("/reset-password?token=invalid");
  await page.getByLabel("New password", { exact: true }).fill(password);
  await page.getByLabel("Confirm new password", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Update password" }).click();
  await expect(page.getByText(/invalid or expired/)).toBeVisible();
  await page.goto(
    "/api/auth/verify-email?token=invalid&callbackURL=/onboarding",
  );
  await expect(page.locator("body")).not.toContainText("Welcome,");
  expect((await request.get("/api/health")).status()).toBe(200);
});
test("roadmap filters, details and keyboard interaction", async ({ page }) => {
  await page.goto("/curriculum");
  await page.getByLabel("Search curriculum").fill("Binary Search Patterns");
  await expect(page.getByText(/1 of 40 modules/)).toBeVisible();
  await page.getByRole("button", { name: /Binary Search Patterns/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await noAxe(page);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.getByLabel("Availability").selectOption("AVAILABLE");
  await expect(page.getByText("No matching modules")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.getByLabel("Curriculum level").selectOption("level-2");
  await expect(page.getByText(/6 of 40 modules/)).toBeVisible();
  await shot(page, "curriculum");
});
for (const viewport of [
  { width: 1440, height: 1000 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
])
  test(`landing is accessible at ${viewport.width}px in both themes`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Learn to think",
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.getByRole("button", { name: "Next step", exact: true }).click();
    await expect(page.getByText("FOUND", { exact: true })).toBeVisible();
    await page.getByLabel("Search target").selectOption("20");
    for (let i = 0; i < 4; i++) {
      const next = page.getByRole("button", { name: "Next step", exact: true });
      if (await next.isEnabled()) await next.click();
    }
    await expect(page.getByText("NOT FOUND", { exact: true })).toBeVisible();
    await noAxe(page);
    await shot(page, `landing-light-${viewport.width}`);
    await page.evaluate(() => {
      localStorage.setItem("theme", "dark");
    });
    await page.reload();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await noAxe(page);
    await shot(page, `landing-dark-${viewport.width}`);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(
      page.getByRole("button", { name: "Play", exact: true }),
    ).toBeEnabled();
  });

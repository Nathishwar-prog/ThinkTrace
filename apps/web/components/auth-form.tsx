"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registrationSchema, safeRedirect } from "@thinktrace/shared";
import { authClient } from "@/lib/auth-client";
import { Alert, Button, Field, Input, PasswordInput } from "@thinktrace/ui";
import type { z } from "zod";
type Kind =
  "sign-in" | "sign-up" | "verify-email" | "forgot-password" | "reset-password";
const titles = {
  "sign-in": "Welcome back",
  "sign-up": "Start thinking differently",
  "verify-email": "Check your inbox",
  "forgot-password": "Reset your password",
  "reset-password": "Choose a new password",
};
export function AuthForm({ kind }: { kind: Kind }) {
  const router = useRouter();
  const params = useSearchParams();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const form = useForm<z.infer<typeof registrationSchema>>({
    resolver: zodResolver(registrationSchema),
  });
  async function register(values: z.infer<typeof registrationSchema>) {
    setBusy(true);
    setError("");
    try {
      const result = await authClient.signUp.email({
        name: values.name,
        email: values.email,
        password: values.password,
        callbackURL: "/onboarding",
      });
      if (result.error)
        setError(result.error.message || "Unable to create your account.");
      else router.push("/verify-email");
    } catch {
      setError("Unable to connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "");
    const password = String(data.get("password") || "");
    try {
      if (kind === "sign-in") {
        const result = await authClient.signIn.email({
          email,
          password,
          callbackURL: safeRedirect(params.get("next")),
        });
        if (result.error?.code === "EMAIL_NOT_VERIFIED") {
          router.push("/verify-email");
        } else if (result.error) {
          setError(result.error.message || "Unable to sign in.");
        } else {
          router.push(safeRedirect(params.get("next")));
          router.refresh();
        }
      }
      if (kind === "forgot-password") {
        await authClient.requestPasswordReset({
          email,
          redirectTo: "/reset-password",
        });
        setMessage(
          "If an account exists for this email, a password reset link will arrive shortly.",
        );
      }
      if (kind === "verify-email") {
        const result = await authClient.sendVerificationEmail({
          email,
          callbackURL: "/onboarding",
        });
        if (result.error)
          setError("Unable to send now. Please wait and try again.");
        else
          setMessage(
            "If this account needs verification, a new link has been sent.",
          );
      }
      if (kind === "reset-password") {
        if (password !== data.get("confirmPassword")) {
          setError("Passwords must match.");
          return;
        }
        const token = params.get("token");
        if (!token) {
          setError("This reset link is invalid. Request a new one.");
          return;
        }
        const result = await authClient.resetPassword({
          newPassword: password,
          token,
        });
        if (result.error)
          setError("This reset link is invalid or expired. Request a new one.");
        else {
          setMessage("Password updated. You can now sign in.");
        }
      }
    } catch {
      setError("Unable to connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-form">
      <p className="eyebrow">YOUR THINKTRACE ACCOUNT</p>
      <h1>{titles[kind]}</h1>
      <p>
        {kind === "sign-up"
          ? "Build a learning plan that starts where you are."
          : kind === "verify-email"
            ? "Use the link in your email to verify your account. Links expire after one hour."
            : "Learn the logic. Trace the thinking."}
      </p>
      {params.get("error") && (
        <Alert>
          The link is invalid or expired. Request a fresh link below.
        </Alert>
      )}
      {error && (
        <div className="alert field-error" role="alert">
          {error}
        </div>
      )}
      {message && <Alert>{message}</Alert>}
      {kind === "sign-up" ? (
        <form onSubmit={form.handleSubmit(register)} noValidate>
          <Field
            label="Full name"
            htmlFor="name"
            error={form.formState.errors.name?.message}
          >
            <Input id="name" autoComplete="name" {...form.register("name")} />
          </Field>
          <Field
            label="Email address"
            htmlFor="email"
            error={form.formState.errors.email?.message}
          >
            <Input
              id="email"
              type="email"
              autoComplete="email"
              {...form.register("email")}
            />
          </Field>
          <Field
            label="Password"
            htmlFor="password"
            error={form.formState.errors.password?.message}
          >
            <PasswordInput
              id="password"
              autoComplete="new-password"
              {...form.register("password")}
            />
          </Field>
          <p className="small-text">
            Use 12–128 characters. Passphrases are welcome.
          </p>
          <Field
            label="Confirm password"
            htmlFor="confirmPassword"
            error={form.formState.errors.confirmPassword?.message}
          >
            <PasswordInput
              id="confirmPassword"
              autoComplete="new-password"
              {...form.register("confirmPassword")}
            />
          </Field>
          <Button disabled={busy}>
            {busy ? "Creating account…" : "Create account"}
          </Button>
        </form>
      ) : (
        <form onSubmit={submit}>
          {kind !== "reset-password" && (
            <Field label="Email address" htmlFor="email">
              <Input
                required
                id="email"
                name="email"
                type="email"
                autoComplete="email"
              />
            </Field>
          )}
          {(kind === "sign-in" || kind === "reset-password") && (
            <Field
              label={kind === "reset-password" ? "New password" : "Password"}
              htmlFor="password"
            >
              <PasswordInput
                required
                id="password"
                name="password"
                minLength={kind === "reset-password" ? 12 : undefined}
                maxLength={128}
                autoComplete={
                  kind === "reset-password"
                    ? "new-password"
                    : "current-password"
                }
              />
            </Field>
          )}
          {kind === "reset-password" && (
            <Field label="Confirm new password" htmlFor="confirmPassword">
              <PasswordInput
                required
                id="confirmPassword"
                name="confirmPassword"
                autoComplete="new-password"
              />
            </Field>
          )}
          {kind === "sign-in" && (
            <Link className="small-text" href="/forgot-password">
              Forgot password?
            </Link>
          )}
          <Button disabled={busy}>
            {busy
              ? "Please wait…"
              : kind === "sign-in"
                ? "Sign in"
                : kind === "verify-email"
                  ? "Resend verification email"
                  : kind === "forgot-password"
                    ? "Send reset link"
                    : "Update password"}
          </Button>
        </form>
      )}
      <div className="auth-links">
        {kind === "sign-in" ? (
          <>
            New to ThinkTrace? <Link href="/sign-up">Create an account</Link>
          </>
        ) : (
          <>
            Already verified? <Link href="/sign-in">Sign in</Link>
          </>
        )}
        {kind === "reset-password" && (
          <p>
            <Link href="/forgot-password">Request a new reset link</Link>
          </p>
        )}
        {kind === "verify-email" && (
          <p>
            <Link href="/onboarding">I’ve verified my email →</Link>
          </p>
        )}
      </div>
    </div>
  );
}

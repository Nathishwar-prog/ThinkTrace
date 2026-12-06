"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Button,
  Card,
  Field,
  Input,
  Textarea,
  Select,
  PasswordInput,
  Alert,
  toast,
  Avatar,
} from "@thinktrace/ui";
import { profileSchema, learningSchema } from "@thinktrace/shared";
import { mutate } from "@/lib/client-api";
import { LearningFields, type LearningValues } from "./learning-fields";
import { authClient } from "@/lib/auth-client";
export function ProfileForm({
  name,
  email,
  username,
  bio,
}: {
  name: string;
  email: string;
  username: string | null;
  bio: string | null;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    const parsed = profileSchema.safeParse(Object.fromEntries(f));
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setBusy(true);
    try {
      await mutate("/api/me/profile", parsed.data);
      toast.success("Profile saved");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save");
    } finally {
      setBusy(false);
    }
  }
  return (
    <Card>
      <div className="split">
        <h2>Personal information</h2>
        <Avatar name={name} />
      </div>
      <p className="small-text">
        Your initials are used as your avatar. Uploads are not yet available.
      </p>
      {error && <Alert>{error}</Alert>}
      <form onSubmit={submit}>
        <Field label="Display name" htmlFor="name">
          <Input
            id="name"
            name="name"
            required
            minLength={2}
            maxLength={80}
            defaultValue={name}
          />
        </Field>
        <Field label="Email address (verified)" htmlFor="email">
          <Input id="email" value={email} disabled />
        </Field>
        <p className="small-text">
          Email changes require a future verification workflow.
        </p>
        <Field label="Username" htmlFor="username">
          <Input
            id="username"
            name="username"
            defaultValue={username || ""}
            maxLength={30}
            placeholder="your_username"
          />
        </Field>
        <Field label="Bio" htmlFor="bio">
          <Textarea
            id="bio"
            name="bio"
            defaultValue={bio || ""}
            maxLength={500}
          />
        </Field>
        <Button disabled={busy}>{busy ? "Saving…" : "Save profile"}</Button>
      </form>
    </Card>
  );
}
export function LearningForm({ initial }: { initial: LearningValues }) {
  const [values, setValues] = useState<LearningValues>({
    experienceLevel: initial.experienceLevel,
    primaryLanguage: initial.primaryLanguage,
    learningGoal: initial.learningGoal,
    dailyStudyMinutes: initial.dailyStudyMinutes,
    weeklyStudyDays: initial.weeklyStudyDays,
    timezone: initial.timezone,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  return (
    <Card>
      <h2>Learning preferences</h2>
      <p>Choose a sustainable rhythm. Your plan is yours to adjust.</p>
      {error && <Alert>{error}</Alert>}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const parsed = learningSchema.safeParse(values);
          if (!parsed.success) {
            setError(parsed.error.issues[0].message);
            return;
          }
          setBusy(true);
          setError("");
          try {
            await mutate("/api/me/learning", parsed.data);
            toast.success("Learning plan saved");
            router.refresh();
          } catch (e) {
            setError(e instanceof Error ? e.message : "Unable to save");
          } finally {
            setBusy(false);
          }
        }}
      >
        <LearningFields values={values} onChange={setValues} />
        <Button disabled={busy}>
          {busy ? "Saving…" : "Save learning plan"}
        </Button>
      </form>
    </Card>
  );
}
export type PreferenceValues = {
  theme: "LIGHT" | "DARK" | "SYSTEM";
  reducedMotionPreference: "SYSTEM" | "REDUCED";
  sidebarCollapsed: boolean;
  emailLearningUpdates: boolean;
};
export function AppearanceForm({ initial }: { initial: PreferenceValues }) {
  const [values, setValues] = useState<PreferenceValues>({
    theme: initial.theme,
    reducedMotionPreference: initial.reducedMotionPreference,
    sidebarCollapsed: initial.sidebarCollapsed,
    emailLearningUpdates: initial.emailLearningUpdates,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const { setTheme } = useTheme();
  const router = useRouter();
  return (
    <Card id="appearance">
      <h2>Appearance & preferences</h2>
      {error && <Alert>{error}</Alert>}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError("");
          try {
            await mutate("/api/me/preferences", values);
            setTheme(values.theme.toLowerCase());
            document.documentElement.dataset.reducedMotion = String(
              values.reducedMotionPreference === "REDUCED",
            );
            toast.success("Preferences saved");
            router.refresh();
          } catch (e) {
            setError(e instanceof Error ? e.message : "Unable to save");
          } finally {
            setBusy(false);
          }
        }}
      >
        <Field label="Color theme" htmlFor="theme">
          <Select
            id="theme"
            value={values.theme}
            onChange={(e) =>
              setValues({
                ...values,
                theme: e.target.value as PreferenceValues["theme"],
              })
            }
          >
            <option value="SYSTEM">System</option>
            <option value="LIGHT">Light</option>
            <option value="DARK">Dark</option>
          </Select>
        </Field>
        <Field label="Motion" htmlFor="motion">
          <Select
            id="motion"
            value={values.reducedMotionPreference}
            onChange={(e) =>
              setValues({
                ...values,
                reducedMotionPreference: e.target
                  .value as PreferenceValues["reducedMotionPreference"],
              })
            }
          >
            <option value="SYSTEM">Follow system preference</option>
            <option value="REDUCED">Reduce motion</option>
          </Select>
        </Field>
        <label className="check-row">
          <input
            type="checkbox"
            checked={values.sidebarCollapsed}
            onChange={(e) =>
              setValues({ ...values, sidebarCollapsed: e.target.checked })
            }
          />
          Collapse desktop sidebar
        </label>
        <label className="check-row">
          <input
            type="checkbox"
            checked={values.emailLearningUpdates}
            onChange={(e) =>
              setValues({ ...values, emailLearningUpdates: e.target.checked })
            }
          />
          Opt in to future learning updates
        </label>
        <p className="small-text">
          Learning emails are not sent in Phase 1. This opt-in is off by
          default.
        </p>
        <Button disabled={busy}>{busy ? "Saving…" : "Save preferences"}</Button>
      </form>
    </Card>
  );
}
export function SecurityForm({
  sessions,
  currentSessionId,
}: {
  sessions: { id: string; createdAt: string; expiresAt: string }[];
  currentSessionId: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  return (
    <Card>
      <h2>Password & security</h2>
      {error && <Alert>{error}</Alert>}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const newPassword = String(f.get("newPassword"));
          if (newPassword !== f.get("confirm")) {
            setError("Passwords must match.");
            return;
          }
          setBusy(true);
          setError("");
          try {
            const result = await authClient.changePassword({
              currentPassword: String(f.get("currentPassword")),
              newPassword,
              revokeOtherSessions: true,
            });
            if (result.error)
              setError(result.error.message || "Unable to change password.");
            else {
              toast.success("Password updated. Other sessions revoked.");
              router.refresh();
            }
          } catch {
            setError("Unable to connect. Try again.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <Field label="Current password" htmlFor="currentPassword">
          <PasswordInput
            id="currentPassword"
            name="currentPassword"
            required
            autoComplete="current-password"
          />
        </Field>
        <Field label="New password" htmlFor="newPassword">
          <PasswordInput
            id="newPassword"
            name="newPassword"
            required
            minLength={12}
            maxLength={128}
            autoComplete="new-password"
          />
        </Field>
        <Field label="Confirm new password" htmlFor="confirm">
          <PasswordInput
            id="confirm"
            name="confirm"
            required
            autoComplete="new-password"
          />
        </Field>
        <Button disabled={busy}>
          {busy ? "Updating…" : "Change password"}
        </Button>
      </form>
      <h3 style={{ marginTop: 32 }}>Active sessions</h3>
      <ul className="activity-list">
        {sessions.map((s) => (
          <li key={s.id}>
            <span>
              {s.id === currentSessionId ? "Current session" : "Other session"}
            </span>
            <span>Expires {s.expiresAt.slice(0, 10)}</span>
          </li>
        ))}
      </ul>
      <Button
        variant="secondary"
        style={{ marginTop: 20 }}
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          try {
            const result = await authClient.revokeOtherSessions();
            if (result.error) setError("Could not revoke other sessions.");
            else {
              toast.success("Other sessions revoked");
              router.refresh();
            }
          } catch {
            setError("Unable to connect.");
          } finally {
            setBusy(false);
          }
        }}
      >
        Revoke other sessions
      </Button>
    </Card>
  );
}

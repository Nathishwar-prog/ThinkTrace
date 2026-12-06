"use client";
import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  learningSchema,
  languages,
  goals,
  label,
  recommendedLevel,
} from "@thinktrace/shared";
import {
  Alert,
  Button,
  Card,
  Field,
  Input,
  Progress,
  Select,
} from "@thinktrace/ui";
import { mutate } from "@/lib/client-api";
import type { LearningValues } from "./learning-fields";
const initial: LearningValues = {
  experienceLevel: "BEGINNER",
  learningGoal: "LEARN_DSA",
  primaryLanguage: "PYTHON",
  dailyStudyMinutes: 30,
  weeklyStudyDays: 5,
  timezone: "UTC",
};
const titles = [
  "Where are you starting?",
  "What are you working toward?",
  "Choose your language",
  "Make room for learning",
  "Your learning plan",
];
function OnboardingInner({ userId }: { userId: string }) {
  const [step, setStep] = useState(0);
  const [values, setRawValues] = useState<LearningValues>(() => {
    try {
      const draft = localStorage.getItem(`thinktrace-onboarding-${userId}`);
      const parsed = draft ? learningSchema.safeParse(JSON.parse(draft)) : null;
      return parsed?.success
        ? parsed.data
        : {
            ...initial,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          };
    } catch {
      return initial;
    }
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const storageKey = `thinktrace-onboarding-${userId}`;
  function setValues(next: LearningValues) {
    setRawValues(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      setError(
        "Draft storage is unavailable. Keep this page open until you finish.",
      );
    }
  }
  function next() {
    const parsed = learningSchema.safeParse(values);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    setError("");
    setStep(step + 1);
  }
  async function complete() {
    setBusy(true);
    setError("");
    try {
      await mutate("/api/onboarding/complete", values, "POST");
      localStorage.removeItem(storageKey);
      router.push("/dashboard");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save");
    } finally {
      setBusy(false);
    }
  }
  const options =
    step === 0
      ? [
          ["BEGINNER", "Complete beginner", "Start with the foundations."],
          [
            "BASIC",
            "Basic programming knowledge",
            "You can write simple programs.",
          ],
          [
            "INTERMEDIATE",
            "Familiar with fundamental DSA",
            "Build on data structure basics.",
          ],
          [
            "ADVANCED",
            "Experienced problem solver",
            "Explore patterns and advanced ideas.",
          ],
        ]
      : step === 1
        ? goals.map((v) => [v, label(v), ""])
        : languages.map((v) => [v, label(v), ""]);
  const key =
    step === 0
      ? "experienceLevel"
      : step === 1
        ? "learningGoal"
        : "primaryLanguage";
  return (
    <Card>
      <p className="eyebrow">YOUR STARTING POINT / STEP {step + 1} OF 5</p>
      <Progress value={(step + 1) * 20} label="Onboarding progress" />
      <motion.div
        key={step}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18 }}
      >
        <h1>{titles[step]}</h1>
        <p>
          There’s no wrong starting point. You can change your preferences
          later.
        </p>
        {error && <Alert>{error}</Alert>}
        {step < 3 ? (
          <fieldset>
            <legend className="sr-only">{titles[step]}</legend>
            <div className="choice-grid">
              {options.map(([value, title, description]) => (
                <label key={value} className="choice">
                  <input
                    type="radio"
                    name={key}
                    value={value}
                    checked={values[key] === value}
                    onChange={() => setValues({ ...values, [key]: value })}
                  />
                  <span>
                    <strong>{title}</strong>
                    <small>{description}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : step === 3 ? (
          <div className="form-grid">
            <Field label="Daily study minutes" htmlFor="minutes">
              <Select
                id="minutes"
                value={values.dailyStudyMinutes}
                onChange={(e) =>
                  setValues({
                    ...values,
                    dailyStudyMinutes: Number(e.target.value),
                  })
                }
              >
                {[15, 30, 45, 60, 90, 120].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </Select>
            </Field>
            <Field label="Days each week" htmlFor="days">
              <Select
                id="days"
                value={values.weeklyStudyDays}
                onChange={(e) =>
                  setValues({
                    ...values,
                    weeklyStudyDays: Number(e.target.value),
                  })
                }
              >
                {[3, 4, 5, 6, 7].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </Select>
            </Field>
            <Field label="Timezone (IANA)" htmlFor="timezone">
              <Input
                id="timezone"
                value={values.timezone}
                onChange={(e) =>
                  setValues({ ...values, timezone: e.target.value })
                }
              />
            </Field>
          </div>
        ) : (
          <>
            <dl className="plan-list">
              {Object.entries(values).map(([k, v]) => (
                <div key={k}>
                  <dt>{k.replace(/([A-Z])/g, " $1")}</dt>
                  <dd>{label(String(v))}</dd>
                </div>
              ))}
            </dl>
            <Alert>
              Recommended starting point: Level{" "}
              {recommendedLevel(values.experienceLevel)}. This simple suggestion
              is based on your experience, not an assessment.
            </Alert>
          </>
        )}
      </motion.div>
      <div className="onboarding-actions">
        <Button
          variant="secondary"
          disabled={step === 0 || busy}
          onClick={() => setStep(step - 1)}
        >
          Previous
        </Button>
        {step < 4 ? (
          <Button onClick={next}>Next step →</Button>
        ) : (
          <Button onClick={complete} disabled={busy}>
            {busy ? "Saving your plan…" : "Complete onboarding"}
          </Button>
        )}
      </div>
    </Card>
  );
}

const subscribe = () => () => {};
export function Onboarding({ userId }: { userId: string }) {
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return ready ? (
    <OnboardingInner userId={userId} />
  ) : (
    <p role="status">Loading your plan…</p>
  );
}

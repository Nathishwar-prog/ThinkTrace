"use client";
import { Field, Select, Input } from "@thinktrace/ui";
import { experienceLevels, languages, goals, label } from "@thinktrace/shared";
export type LearningValues = {
  experienceLevel: string;
  primaryLanguage: string;
  learningGoal: string;
  dailyStudyMinutes: number;
  weeklyStudyDays: number;
  timezone: string;
};
export function LearningFields({
  values,
  onChange,
}: {
  values: LearningValues;
  onChange: (values: LearningValues) => void;
}) {
  return (
    <div className="form-grid">
      {(
        [
          ["experienceLevel", "Experience level", experienceLevels],
          ["primaryLanguage", "Primary language", languages],
          ["learningGoal", "Learning goal", goals],
        ] as const
      ).map(([key, title, options]) => (
        <Field key={key} label={title} htmlFor={key}>
          <Select
            id={key}
            value={values[key]}
            onChange={(e) => onChange({ ...values, [key]: e.target.value })}
          >
            {options.map((v) => (
              <option key={v} value={v}>
                {label(v)}
              </option>
            ))}
          </Select>
        </Field>
      ))}
      <Field label="Daily study minutes" htmlFor="dailyStudyMinutes">
        <Select
          id="dailyStudyMinutes"
          value={values.dailyStudyMinutes}
          onChange={(e) =>
            onChange({ ...values, dailyStudyMinutes: Number(e.target.value) })
          }
        >
          {[15, 30, 45, 60, 90, 120].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </Select>
      </Field>
      <Field label="Weekly study days" htmlFor="weeklyStudyDays">
        <Select
          id="weeklyStudyDays"
          value={values.weeklyStudyDays}
          onChange={(e) =>
            onChange({ ...values, weeklyStudyDays: Number(e.target.value) })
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
          required
          value={values.timezone}
          onChange={(e) => onChange({ ...values, timezone: e.target.value })}
        />
      </Field>
    </div>
  );
}

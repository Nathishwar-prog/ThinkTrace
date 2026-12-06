"use client";
import { useSyncExternalStore } from "react";
import { ThemeProvider, useTheme } from "next-themes";
import { MotionConfig } from "motion/react";
import { Toaster, Select } from "@thinktrace/ui";
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <MotionConfig reducedMotion="user">
        {children}
        <Toaster richColors position="bottom-right" />
      </MotionConfig>
    </ThemeProvider>
  );
}
const subscribe = () => () => {};
export function ThemeToggle({
  onChange,
}: {
  onChange?: (theme: string) => void;
}) {
  const { theme, setTheme } = useTheme();
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return (
    <Select
      aria-label="Color theme"
      value={ready ? theme || "system" : "system"}
      onChange={(e) => {
        setTheme(e.target.value);
        onChange?.(e.target.value);
      }}
      className="theme-select"
    >
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </Select>
  );
}

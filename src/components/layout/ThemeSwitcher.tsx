"use client";

import {
  getServerTheme,
  getTheme,
  setTheme,
  subscribeToTheme,
  Theme,
} from "@/lib/theme";
import { useSyncExternalStore } from "react";

const options: { value: Theme; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

export function ThemeSwitcher() {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getTheme,
    getServerTheme,
  );

  return (
    <div role="group" aria-label="Colour theme" className="flex gap-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={theme === option.value}
          onClick={() => setTheme(option.value)}
          className="cursor-pointer rounded-sm border border-border-strong px-3 py-2 font-mono text-meta transition-colors aria-pressed:bg-foreground aria-pressed:text-background"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

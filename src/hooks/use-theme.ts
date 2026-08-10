import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "esyariah-theme";

function readStoredTheme(): Theme {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "light" || stored === "dark") return stored;
  return "dark";
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  window.localStorage.setItem(STORAGE_KEY, theme);
}

export function useTheme() {
  // Default dark to match SSR + current portal look; sync from storage after mount.
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    const stored = readStoredTheme();
    setThemeState(stored);
    document.documentElement.classList.toggle("dark", stored === "dark");
  }, []);

  return {
    theme,
    setTheme: (next: Theme) => {
      setThemeState(next);
      applyTheme(next);
    },
    toggleTheme: () => {
      setThemeState((prev) => {
        const next = prev === "dark" ? "light" : "dark";
        applyTheme(next);
        return next;
      });
    },
  };
}

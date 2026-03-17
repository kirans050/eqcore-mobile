"use client";

import { useEffect, useState } from "react";
import lightTheme from "@/themes/light.json";
import darkTheme from "@/themes/dark.json";

export type ThemeMode = "light" | "dark";
export type ThemeColors = typeof lightTheme;

function applyTheme(tokens: ThemeColors) {
  const root = document.documentElement;
  Object.entries(tokens).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
  root.setAttribute("data-theme", tokens["--colorBackground"] === lightTheme["--colorBackground"] ? "light" : "dark");
  document.body.style.backgroundColor = tokens["--colorBackground"];
}

export function useTheme() {
  const [mode, setMode] = useState<ThemeMode>("light");
  const [themeColors, setThemeColors] = useState<ThemeColors>(lightTheme);

  useEffect(() => {
    const saved = localStorage.getItem("theme") as ThemeMode | null;
    const preferred: ThemeMode = saved === "dark" ? "dark" : "light";
    const tokens = preferred === "dark" ? darkTheme : lightTheme;
    setMode(preferred);
    setThemeColors(tokens);
    applyTheme(tokens);
  }, []);

  function toggleTheme() {
    const next: ThemeMode = mode === "light" ? "dark" : "light";
    const tokens = next === "dark" ? darkTheme : lightTheme;
    setMode(next);
    setThemeColors(tokens);
    localStorage.setItem("theme", next);
    applyTheme(tokens);
  }

  return { mode, themeColors, toggleTheme };
}

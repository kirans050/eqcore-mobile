"use client";

import { createContext, useContext, useState, useRef } from "react";
import { useTheme, ThemeMode, ThemeColors } from "@/lib/useTheme";
import { Tab } from "@/components/BottomNav";

interface AppContextValue {
  // Theme
  mode: ThemeMode;
  themeColors: ThemeColors;
  toggleTheme: () => void;
  // Header scroll state
  headerCollapsed: boolean;
  setHeaderCollapsed: (v: boolean) => void;
  // Scroll container ref — attach to <main> so header can detect scroll
  scrollRef: React.RefObject<HTMLDivElement | null>;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { mode, themeColors, toggleTheme } = useTheme();
  const [headerCollapsed, setHeaderCollapsed] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("home");

  return (
    <AppContext.Provider
      value={{
        mode,
        themeColors,
        toggleTheme,
        headerCollapsed,
        setHeaderCollapsed,
        scrollRef,
        activeTab,
        setActiveTab,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used inside AppProvider");
  return ctx;
}

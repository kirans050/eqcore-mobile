"use client";

import { useAppContext } from "@/lib/AppContext";
import { Home, TrendingUp, Briefcase, Search, Newspaper } from "lucide-react";

export type Tab = "home" | "watchlists" | "portfolio" | "search" | "news" | any;

const tabs: { id: Tab; label: string; Icon: React.FC<{ size: number }> }[] = [
  { id: "home", label: "Home", Icon: ({ size }) => <Home size={size} /> },
  {
    id: "watchlists",
    label: "Watchlists",
    Icon: ({ size }) => <TrendingUp size={size} />,
  },
  {
    id: "portfolio",
    label: "Portfolio",
    Icon: ({ size }) => <Briefcase size={size} />,
  },
  { id: "search", label: "Search", Icon: ({ size }) => <Search size={size} /> },
  { id: "news", label: "News", Icon: ({ size }) => <Newspaper size={size} /> },
];

interface BottomNavProps {
  active: Tab;
}

export default function BottomNav({ active }: BottomNavProps) {
  const { setActiveTab } = useAppContext();
  return (
    <nav
      className="flex shrink-0 items-center justify-around px-2 pb-safe pt-2"
      style={{
        backgroundColor: "var(--colorHeaderBg)",
        borderTop: "1px solid var(--colorBorder)",
      }}
    >
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex flex-col items-center gap-0.5 px-3 py-1 text-xs transition-colors"
            style={{
              color: isActive
                ? "var(--colorPrimary)"
                : "var(--colorTextSecondary)",
            }}
          >
            <tab.Icon size={20} />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

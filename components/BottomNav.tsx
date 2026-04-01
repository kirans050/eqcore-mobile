"use client";

import { useAppContext } from "@/lib/AppContext";
import { Home, TrendingUp, Briefcase, Search, Newspaper } from "lucide-react";
import { useMemo } from "react";

export type Tab = "home" | "watchlists" | "portfolio" | "search" | "news" | any;

interface BottomNavProps {
  active: Tab;
}

export default function BottomNav({ active }: BottomNavProps) {
  const { setActiveTab, language } = useAppContext();

  const tabs = useMemo(() => {
    return [
      {
        id: "home",
        label: language.BottomNavBar["Home"],
        Icon: ({ size }: any) => <Home size={size} />,
      },
      {
        id: "watchlists",
        label: language.BottomNavBar["Watchlists"],
        Icon: ({ size }: any) => <TrendingUp size={size} />,
      },
      {
        id: "portfolio",
        label: language.BottomNavBar["Portfolio"],
        Icon: ({ size }: any) => <Briefcase size={size} />,
      },
      {
        id: "search",
        label: language.BottomNavBar["Search"],
        Icon: ({ size }: any) => <Search size={size} />,
      },
      {
        id: "news",
        label: language.BottomNavBar["News"],
        Icon: ({ size }: any) => <Newspaper size={size} />,
      },
    ];
  }, [language]);

  return (
    <nav className="flex shrink-0 items-center justify-around px-2 pt-1">
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() =>
              setActiveTab((value: any) => {
                if (value?.prev == "" && tab.id == "home") {
                  return { ...value, current: "home" };
                } else {
                  return { prev: value?.current, current: tab.id };
                }
              })
            }
            className="flex flex-col items-center gap-0.5 px-3 py-1 text-[9px] transition-colors"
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

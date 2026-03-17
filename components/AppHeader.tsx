"use client";

import { Mail, ChevronDown, CircleUserRound } from "lucide-react";
import { useAppContext } from "@/lib/AppContext";

export default function AppHeader() {
  const { headerCollapsed } = useAppContext();

  return (
    <header
      className="flex h-16 shrink-0 items-center justify-between px-4"
      style={{
        backgroundColor: "var(--colorHeaderBg)",
        boxShadow: "var(--colorShadow)",
        borderBottom: "1px solid var(--colorBorder)",
      }}
    >
      <div className="flex items-center gap-2">
        {/* Avatar + Demo badge — always visible */}
        <div
          className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
          style={{ backgroundColor: "var(--colorBackgroundSecondary)" }}
        >
          {/* <span className="text-sm">👤</span> */}
          <CircleUserRound />
          {/* <span
            className="absolute -bottom-1 left-0 rounded-full px-1.5 py-0.5 text-[10px] font-bold"
            style={{
              backgroundColor: "var(--colorBadgeDemo)",
              color: "#fff",
            }}
          >
            Demo
          </span> */}
        </div>

        {/* Equity — only shown when header is collapsed (greeting scrolled out) */}
        {headerCollapsed && (
          <div className="flex items-center gap-1">
            <ChevronDown
              className="h-4 w-4"
              style={{ color: "var(--colorTextSecondary)" }}
            />
            <div>
              <div className="text-base font-semibold">$1,019.18</div>
              <div className="text-xs" style={{ color: "var(--colorPrimary)" }}>
                +$19.21
              </div>
            </div>
          </div>
        )}
      </div>

      <button
        className="flex h-9 w-9 items-center justify-center rounded-full"
        style={{ backgroundColor: "var(--colorBackgroundSecondary)" }}
      >
        <Mail className="h-5 w-5" style={{ color: "var(--colorText)" }} />
      </button>
    </header>
  );
}

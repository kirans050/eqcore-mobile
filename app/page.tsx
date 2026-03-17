"use client";

import { useState, useRef, useEffect } from "react";
import BottomNav, { Tab } from "@/components/BottomNav";
import AppHeader from "@/components/AppHeader";
import HomeTab from "@/components/pages/HomeTab";
import WatchlistsTab from "@/components/pages/WatchlistsTab";
import PortfolioTab from "@/components/pages/PortfolioTab";
import SearchTab from "@/components/pages/SearchTab";
import NewsTab from "@/components/pages/NewsTab";
import { useAppContext } from "@/lib/AppContext";
import Registration from "@/components/pages/Registration";
import KYC from "@/components/pages/KYC";

export default function Page() {
  const { setHeaderCollapsed, activeTab } = useAppContext();
  const greetingRef = useRef<HTMLDivElement | null>(null);

  function handleScroll(e: React.UIEvent<HTMLElement>) {
    if (activeTab !== "home" || !greetingRef.current) return;
    const greetingBottom = greetingRef.current.offsetHeight;
    setHeaderCollapsed(e.currentTarget.scrollTop >= greetingBottom);
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      {activeTab == "registration" || activeTab == "kyc" ? null : <AppHeader />}
      <main className="flex-1 overflow-y-auto" onScroll={handleScroll}>
        {activeTab === "home" && <HomeTab greetingRef={greetingRef} />}
        {activeTab === "watchlists" && <WatchlistsTab />}
        {activeTab === "portfolio" && <PortfolioTab />}
        {activeTab === "search" && <SearchTab />}
        {activeTab === "news" && <NewsTab />}
        {activeTab === "registration" && <Registration />}
        {activeTab === "kyc" && <KYC />}
      </main>
      {activeTab == "registration" || activeTab == "kyc" ? null : (
        <BottomNav active={activeTab} />
      )}
    </div>
  );
}

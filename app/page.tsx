"use client";

import { useState, useRef, useEffect, useMemo } from "react";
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
import EconomicCalender from "@/components/pages/EconomicCalender";
import MyAccounts from "@/components/pages/MyAccounts";
import AdjustBalance from "@/components/pages/AdjustBalance";
import TradeOperation from "@/components/pages/TradeOperation";
import PersonalDetails from "@/components/pages/PersonalDetails";
import Help from "@/components/pages/Help";
import TradingAnalytics from "@/components/pages/TradingAnalytics";
import TradeDetails from "@/components/pages/TradeDetails";
import Trade from "@/components/pages/Trade";

export default function Page() {
  const { setHeaderCollapsed, activeTab, hideNavHeaderBar } = useAppContext();
  const greetingRef = useRef<HTMLDivElement | null>(null);
  const currentTab = useMemo(() => {
    return activeTab[activeTab?.length - 1];
  }, [activeTab]);

  function handleScroll(e: React.UIEvent<HTMLElement>) {
    let currentTab = activeTab[activeTab?.length - 1];
    if (currentTab !== "home" || !greetingRef.current) return;
    const greetingBottom = greetingRef.current.offsetHeight;
    setHeaderCollapsed(e.currentTarget.scrollTop >= greetingBottom);
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      {hideNavHeaderBar?.header ? null : <AppHeader />}
      <main className="flex-1 overflow-y-auto" onScroll={handleScroll}>
        {currentTab === "home" && <HomeTab greetingRef={greetingRef} />}
        {currentTab === "watchlists" && <WatchlistsTab />}
        {currentTab === "portfolio" && <PortfolioTab />}
        {currentTab === "search" && <SearchTab />}
        {currentTab === "news" && <NewsTab />}
        {currentTab === "registration" && <Registration />}
        {currentTab === "kyc" && <KYC />}
        {currentTab === "EconomicCalender" && <EconomicCalender />}
        {currentTab === "MyAccounts" && <MyAccounts />}
        {currentTab === "AdjustBalance" && <AdjustBalance />}
        {currentTab === "TradeOperation" && <TradeOperation />}
        {currentTab === "PersonalDetails" && <PersonalDetails />}
        {currentTab === "Help" && <Help />}
        {currentTab === "TradingAnalytics" && <TradingAnalytics />}
        {currentTab === "TradeDetails" && <TradeDetails />}
        {currentTab === "Trade" && <Trade />}
      </main>
      {hideNavHeaderBar?.navBar ? null : (
        <BottomNav active={activeTab?.current} />
      )}
    </div>
  );
}

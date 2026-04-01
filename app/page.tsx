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
import EconomicCalender from "@/components/pages/EconomicCalender";
import MyAccounts from "@/components/pages/MyAccounts";
import AdjustBalance from "@/components/pages/AdjustBalance";
import TradeOperation from "@/components/pages/TradeOperation";
import PersonalDetails from "@/components/pages/PersonalDetails";
import Help from "@/components/pages/Help";
import TradingAnalytics from "@/components/pages/TradingAnalytics";
import TradeDetails from "@/components/pages/TradeDetails";

export default function Page() {
  const { setHeaderCollapsed, activeTab, hideHeader, hideNavBar } =
    useAppContext();
  const greetingRef = useRef<HTMLDivElement | null>(null);

  function handleScroll(e: React.UIEvent<HTMLElement>) {
    if (activeTab?.current !== "home" || !greetingRef.current) return;
    const greetingBottom = greetingRef.current.offsetHeight;
    setHeaderCollapsed(e.currentTarget.scrollTop >= greetingBottom);
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      {activeTab?.current == "registration" ||
      activeTab?.current == "kyc" ||
      activeTab?.current == "EconomicCalender" ||
      activeTab?.current == "MyAccounts" ||
      activeTab?.current == "AdjustBalance" ||
      activeTab?.current == "TradeOperation" ||
      activeTab?.current == "PersonalDetails" ||
      activeTab?.current == "TradingAnalytics" ||
      activeTab?.current == "TradeDetails" ||
      hideHeader ? null : (
        <AppHeader />
      )}
      <main className="flex-1 overflow-y-auto" onScroll={handleScroll}>
        {activeTab?.current === "home" && <HomeTab greetingRef={greetingRef} />}
        {activeTab?.current === "watchlists" && <WatchlistsTab />}
        {activeTab?.current === "portfolio" && <PortfolioTab />}
        {activeTab?.current === "search" && <SearchTab />}
        {activeTab?.current === "news" && <NewsTab />}
        {activeTab?.current === "registration" && <Registration />}
        {activeTab?.current === "kyc" && <KYC />}
        {activeTab?.current === "EconomicCalender" && <EconomicCalender />}
        {activeTab?.current === "MyAccounts" && <MyAccounts />}
        {activeTab?.current === "AdjustBalance" && <AdjustBalance />}
        {activeTab?.current === "TradeOperation" && <TradeOperation />}
        {activeTab?.current === "PersonalDetails" && <PersonalDetails />}
        {activeTab?.current === "Help" && <Help />}
        {activeTab?.current === "TradingAnalytics" && <TradingAnalytics />}
        {activeTab?.current === "TradeDetails" && <TradeDetails />}
      </main>
      {activeTab?.current == "registration" ||
      activeTab?.current == "kyc" ||
      activeTab?.current == "EconomicCalender" ||
      activeTab?.current == "TradeDetails" ||
      hideNavBar ||
      activeTab?.current == "AdjustBalance" ? null : (
        <BottomNav active={activeTab?.current} />
      )}
    </div>
  );
}

"use client";

import {
  CalendarDays,
  ChevronDown,
  ChevronRight,
  IdCard,
  Settings,
} from "lucide-react";
import IndicesSection from "../HomeTab/IndicesSection";
import {
  DiscoverMarket,
  FavouritesItem,
  IndicesData,
  MostTraded,
  MoversData,
  NewsItem,
  VolatileItem,
  Watchlist,
} from "@/types/HomeTab";
import FavouritesSection from "../HomeTab/FavouritesSection";
import DiscoverMarketsSection from "../HomeTab/DiscoverMarketsSection";
import PriceAlertsSection from "../HomeTab/PriceAlertsSection";
import CuratedWatchlistsSection from "../HomeTab/CuratedWatchlistsSection";
import MostTradedSection from "../HomeTab/MostTradedSection";
import MostVolatileSection from "../HomeTab/MostVolatileSection";
import BiggestMoversSection from "../HomeTab/BiggestMoversSection";
import NewsSection from "../HomeTab/NewsSection";
import PortfolioSection from "../HomeTab/PortfolioSection";
import { Card, CardContent } from "../ui/card";
import { useAppContext } from "@/lib/AppContext";
import { useEffect, useState } from "react";

export default function HomeTab({ greetingRef }: any) {
  const {
    pageNextHandler,
    language,
    setHideNavHeaderBar,
    setOpenAccountModal,
    selectedAccount,
  } = useAppContext();
  const indicesData: IndicesData = {
    America: [
      {
        name: "US Tech 100",
        value: "24,929.6",
        change: "-0.21%",
        negative: true,
      },
      {
        name: "US Wall Street 30",
        value: "47,626.2",
        change: "-0.20%",
        negative: true,
      },
      { name: "US 500", value: "6,775.0", change: "-0.24%", negative: true },
      {
        name: "US Small Cap 2000",
        value: "2,198.4",
        change: "-0.31%",
        negative: true,
      },
      {
        name: "US Tech 100",
        value: "24,929.6",
        change: "-0.21%",
        negative: true,
      },
      {
        name: "US Wall Street 30",
        value: "47,626.2",
        change: "-0.20%",
        negative: true,
      },
      { name: "US 500", value: "6,775.0", change: "-0.24%", negative: true },
      {
        name: "US Small Cap 2000",
        value: "2,198.4",
        change: "-0.31%",
        negative: true,
      },
    ],
    Europe: [
      { name: "DE40", value: "23,180.0", change: "-0.60%", negative: true },
      { name: "UK100", value: "8,654.2", change: "+0.12%", negative: false },
      { name: "FR40", value: "8,124.5", change: "-0.18%", negative: true },
      { name: "ES35", value: "13,402.0", change: "+0.05%", negative: false },
      { name: "DE40", value: "23,180.0", change: "-0.60%", negative: true },
      { name: "UK100", value: "8,654.2", change: "+0.12%", negative: false },
      { name: "FR40", value: "8,124.5", change: "-0.18%", negative: true },
      { name: "ES35", value: "13,402.0", change: "+0.05%", negative: false },
    ],
    Asia: [
      { name: "J225", value: "37,946.3", change: "-0.55%", negative: true },
      { name: "HK50", value: "23,814.0", change: "+0.88%", negative: false },
      { name: "CHINA50", value: "13,045.0", change: "+0.32%", negative: false },
      { name: "SING30", value: "3,780.5", change: "-0.10%", negative: true },
      { name: "J225", value: "37,946.3", change: "-0.55%", negative: true },
      { name: "HK50", value: "23,814.0", change: "+0.88%", negative: false },
      { name: "CHINA50", value: "13,045.0", change: "+0.32%", negative: false },
      { name: "SING30", value: "3,780.5", change: "-0.10%", negative: true },
    ],
  };

  const favourites: FavouritesItem[] = [
    {
      name: "Gold",
      price: "5,182.03",
      change: "-0.21%",
      negative: true,
      sparkColor: "negative" as const,
    },
    {
      name: "AMC Entertainment limited",
      price: "1.1129",
      change: "0%",
      negative: false,
      sparkColor: "neutral" as const,
    },
    {
      name: "Silver",
      price: "86.373",
      change: "-2.28%",
      negative: true,
      sparkColor: "negative" as const,
    },
    {
      name: "Gold",
      price: "5,182.03",
      change: "-0.21%",
      negative: true,
      sparkColor: "negative" as const,
    },
    {
      name: "AMC Entertainme...",
      price: "1.1129",
      change: "0%",
      negative: false,
      sparkColor: "neutral" as const,
    },
    {
      name: "Silver",
      price: "86.373",
      change: "-2.28%",
      negative: true,
      sparkColor: "negative" as const,
    },
    {
      name: "Gold",
      price: "5,182.03",
      change: "-0.21%",
      negative: true,
      sparkColor: "negative" as const,
    },
    {
      name: "AMC Entertainme...",
      price: "1.1129",
      change: "0%",
      negative: false,
      sparkColor: "neutral" as const,
    },
    {
      name: "Silver",
      price: "86.373",
      change: "-2.28%",
      negative: true,
      sparkColor: "negative" as const,
    },
  ];

  const favSparklines: number[] = [
    5154, 5148, 5140, 5135, 5142, 5138, 5129, 5122, 5130, 5125, 5118, 5109,
    5115, 5108, 5099, 5102, 5095, 5088,
  ];

  const markets: DiscoverMarket[] = [
    { name: "Shares", emoji: "S" },
    { name: "Indices", emoji: "I" },
    { name: "Commodities", emoji: "C" },
    { name: "Forex", emoji: "F" },
    { name: "ETF", emoji: "E" },
    { name: "Cryptos", emoji: "B" },
  ];

  const watchlists: Watchlist[] = [
    { name: "Energy", bg: "from-orange-700 to-orange-500" },
    { name: "Gas and oil", bg: "from-blue-900 to-blue-600" },
    { name: "Big tech", bg: "from-slate-800 to-slate-600" },
    { name: "Energy", bg: "from-orange-700 to-orange-500" },
    { name: "Gas and oil", bg: "from-blue-900 to-blue-600" },
    { name: "Big tech", bg: "from-slate-800 to-slate-600" },
    { name: "Energy", bg: "from-orange-700 to-orange-500" },
    { name: "Gas and oil", bg: "from-blue-900 to-blue-600" },
    { name: "Big tech", bg: "from-slate-800 to-slate-600" },
  ];

  const mostTraded: MostTraded[] = [
    { name: "Gold", change: "-0.25%", negative: true, emoji: "G" },
    { name: "Oil - Crude", change: "+0.28%", negative: false, emoji: "O" },
    { name: "US100", change: "-0.21%", negative: true, emoji: "U" },
    { name: "Oil - Brent", change: "0%", negative: false, emoji: "O" },
    { name: "Silver", change: "-2.29%", negative: true, emoji: "S" },
    { name: "J225", change: "-0.55%", negative: true, emoji: "J" },
    { name: "BTC/USD", change: "-1.41%", negative: true, emoji: "B" },
    { name: "DE40", change: "-0.60%", negative: true, emoji: "D" },
  ];

  const movers: MoversData = {
    "Top risers": [
      {
        name: "Internet Computer...",
        price: "2.7236",
        change: "+10.53%",
        sparkColor: "positive" as const,
        emoji: "I",
      },
      {
        name: "Soitec",
        price: "48.78",
        change: "+8.95%",
        sparkColor: "positive" as const,
        emoji: "S",
      },
      {
        name: "Exail Technologies",
        price: "132.5322",
        change: "+3.45%",
        sparkColor: "neutral" as const,
        emoji: "E",
        closed: true,
      },
    ],
    "Top fallers": [
      {
        name: "Silver",
        price: "86.37",
        change: "-2.28%",
        sparkColor: "negative" as const,
        emoji: "S",
      },
      {
        name: "BTC/USD",
        price: "83,420",
        change: "-1.41%",
        sparkColor: "negative" as const,
        emoji: "B",
      },
      {
        name: "DE40",
        price: "23,180",
        change: "-0.60%",
        sparkColor: "negative" as const,
        emoji: "D",
      },
    ],
  };

  const newsItems: NewsItem[] = [
    {
      title:
        "AALBERTS NV - AGREEMENT TO DIVEST BROEN, ANNUAL REVENUE APPROXIMATELY EUR 82 MILLION WITH 50...",
      time: "A moment ago",
      breaking: true,
    },
    {
      title:
        "IEA to propose record release of strategic stocks in response to Iran war oil price surge",
      time: "A moment ago",
      breaking: false,
    },
    {
      title: "FCA Imposes Restrictions On Sendsii",
      time: "2 minutes ago",
      breaking: true,
    },
  ];

  const volatile: VolatileItem[] = [
    {
      name: "Xtrackers ShortD...",
      price: "0.50",
      change: "0%",
      sparkColor: "neutral" as const,
      ticker: "XSD2",
      closed: true,
    },
    {
      name: "Pebble Group PLC...",
      price: "0.5110",
      change: "0%",
      sparkColor: "neutral" as const,
      ticker: "PEBB",
      closed: true,
    },
    {
      name: "GRT/BTC",
      price: "0.00000046",
      change: "+4.00%",
      sparkColor: "neutral" as const,
      ticker: "GRT",
      closed: true,
    },
  ];

  const [kycStep, setKycStep] = useState(1);

  return (
    <div className="pb-4" style={{ backgroundColor: "var(--colorBackground)" }}>
      <div className="mb-5">
        <div ref={greetingRef} className="px-8 pb-4 pt-3">
          <h1 className="text-xl" style={{ color: "var(--colorText)" }}>
            {language.Home["Good_evening"]}, Prakash!
          </h1>
          <button
            className="mt-1 flex items-center gap-1 text-sm"
            onClick={() => setOpenAccountModal(true)}
          >
            {selectedAccount?.name}{" "}
            {selectedAccount?.type && `(${selectedAccount?.type})`}
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <div className="mt-1 flex items-baseline gap-2">
            <span
              className="text-2xl font-semibold"
              style={{ color: "var(--colorText)" }}
            >
              ${selectedAccount?.equity || 0}
            </span>
            <span
              className="text-base"
              style={{ color: "var(--colorPrimary)" }}
            >
              {selectedAccount?.pl ? (selectedAccount?.pl > 0 ? "+" : "-") : ""}
              ${selectedAccount?.pl || 0}
            </span>
          </div>
          <div className="text-xs">
            {selectedAccount?.equity != 0 ? (
              <>
                {language.Home["Margin"]} &nbsp;|&nbsp; $
                {selectedAccount?.margin} • {selectedAccount?.free_margin}%
              </>
            ) : (
              <>{language.Home["Margin"]} &nbsp;|&nbsp; $0</>
            )}
          </div>
        </div>
        <Card className="mx-4 py-3">
          {kycStep == 0 ? (
            <CardContent
              className="flex items-center justify-between"
              onClick={() => {
                setHideNavHeaderBar({
                  navBar: true,
                  header: true,
                });
                pageNextHandler("registration");
              }}
            >
              <div className="flex items-center gap-2">
                <CalendarDays size={18} />
                <span className="text-sm font-semibold">
                  {language.Home["Complete_your_registration"]}
                </span>
              </div>
              <ChevronRight
                className="h-4 w-4"
                style={{ color: "var(--colorTextSecondary)" }}
              />
            </CardContent>
          ) : (
            <CardContent
              className="flex items-center justify-between"
              onClick={() => {
                setHideNavHeaderBar({
                  navBar: true,
                  header: true,
                });
                pageNextHandler("kyc");
              }}
            >
              <div className="flex items-center gap-2">
                <IdCard size={18} />
                <span className="text-sm font-semibold">
                  {language.Home["Please_upload_your_ID"]}
                </span>
              </div>
              <ChevronRight
                className="h-4 w-4"
                style={{ color: "var(--colorTextSecondary)" }}
              />
            </CardContent>
          )}
        </Card>
      </div>
      <IndicesSection indicesData={indicesData} />
      <FavouritesSection
        favourites={favourites}
        favSparklines={favSparklines}
      />
      <DiscoverMarketsSection markets={markets} />
      <PriceAlertsSection />
      <CuratedWatchlistsSection watchlists={watchlists} />
      <MostTradedSection mostTraded={mostTraded} />
      <MostVolatileSection volatile={volatile} favSparklines={favSparklines} />
      <BiggestMoversSection movers={movers} favSparklines={favSparklines} />
      <NewsSection newsItems={newsItems} />
      <PortfolioSection />
      <div className="flex justify-center pb-4">
        <button
          className="flex items-center gap-2 rounded-full px-2 py-1 text-sm"
          style={{
            border: "1px solid var(--colorPrimary)",
            color: "var(--colorPrimary)",
          }}
        >
          <Settings className="h-4 w-4" />
          {language.Home["Edit"]}
        </button>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import AnimationView from "../common/AnimationView";
import { useAppContext } from "@/lib/AppContext";
import { ArrowLeft, ChevronRight, Copy } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { toast } from "sonner";

const TradeDetails = () => {
  const [isVisible, setIsVisible] = useState(true);
  const { language, pageBackHandler, setHideNavHeaderBar, pageNextHandler } =
    useAppContext();

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast(language.TradingAnalytics["Copied_to_clipboard"], {
        position: "top-center",
      });
    } catch (err) {}
  };

  // Modern browsers (99%+ coverage) - no DOM creation needed

  return (
    <AnimationView animation="rightToLeft" isVisible={isVisible}>
      <div
        className="flex flex-col px-4 py-4 gap-3"
        style={{
          background: "var(--colorBackground)",
        }}
      >
        <div className="flex items-center justify-center relative w-full">
          <ArrowLeft
            size={18}
            onClick={() => {
              setIsVisible(false);
              setTimeout(() => {
                setHideNavHeaderBar({
                  navBar: false,
                  header: true,
                });
                pageBackHandler();
              }, 300);
            }}
            className="absolute left-0"
          />
          <p className="text-xs font-bold">
            {language.TradingAnalytics["Trade"]}
          </p>
        </div>
        <Card className="py-3 mt-4">
          <CardContent className="px-4 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <p
                style={{
                  color: "var(--colorTextSecondary)",
                }}
                className="text-xs"
              >
                {language.TradingAnalytics["Status"]}
              </p>
              <p className="text-xs">{language.TradingAnalytics["Closed"]}</p>
            </div>
            <div className="flex items-center justify-between">
              <p
                style={{
                  color: "var(--colorTextSecondary)",
                }}
                className="text-xs"
              >
                {language.TradingAnalytics["Executed_at"]}
              </p>
              <p className="text-xs">10 March 2026 16:03</p>
            </div>
            <div className="flex items-center justify-between">
              <p
                style={{
                  color: "var(--colorTextSecondary)",
                }}
                className="text-xs"
              >
                {language.TradingAnalytics["Triggered_by"]}
              </p>
              <p className="text-xs">User</p>
            </div>
            <div className="flex items-center justify-between">
              <p
                style={{
                  color: "var(--colorTextSecondary)",
                }}
                className="text-xs"
              >
                {language.TradingAnalytics["Currency"]}
              </p>
              <p className="text-xs">USD</p>
            </div>
            <div className="flex items-center justify-between">
              <p
                style={{
                  color: "var(--colorTextSecondary)",
                }}
                className="text-xs"
              >
                {language.TradingAnalytics["Track_ID"]}
              </p>
              <div className="flex items-center gap-1">
                <Copy
                  size={12}
                  onClick={() => copyToClipboard("0000-0000844aafbc")}
                />
                <p className="text-xs">0000-0000844aafbc</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card
          className="py-3"
          onClick={() => {
            setHideNavHeaderBar({
              navBar: true,
              header: true,
            });
            pageNextHandler("Trade");
          }}
        >
          <CardContent className="px-4 flex items-center justify-between">
            <p className="text-xs">Gold</p>
            <ChevronRight
              style={{ color: "var(--colorTextSecondary)" }}
              size={18}
            />
          </CardContent>
        </Card>
        <div className="flex flex-col px-4 gap-2">
          <div className="flex flex-col gap-1">
            <p className="text-sm">{language.TradingAnalytics["Opened"]}</p>
            <p
              style={{ color: "var(--colorTextSecondary)" }}
              className="text-xs"
            >
              10 March 2026 16:03
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center">
              <p className="text-sm">Gold</p>
              <p
                style={{
                  backgroundColor: "var(--colorPrimary)",
                  color: "white",
                }}
                className="px-1 text-sm"
              >
                +0.1
              </p>
            </div>
            <div className="flex justify-between items-center">
              <p
                style={{ color: "var(--colorTextSecondary)" }}
                className="text-sm"
              >
                {language.TradingAnalytics["At_price"]}
              </p>
              <p className="text-sm">$5171.27</p>
            </div>
          </div>
        </div>
        <Card className="py-3">
          <CardContent className="flex flex-col px-4 gap-2">
            <div className="flex flex-col gap-1">
              <p className="text-sm">{language.TradingAnalytics["Closed"]}</p>
              <p
                style={{ color: "var(--colorTextSecondary)" }}
                className="text-xs"
              >
                10 March 2026 16:03
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-center">
                <p className="text-sm">Gold</p>
                <p
                  style={{
                    backgroundColor: "var(--colorError)",
                    color: "white",
                  }}
                  className="px-1 text-sm"
                >
                  -0.1
                </p>
              </div>
              <div className="flex justify-between items-center">
                <p
                  style={{ color: "var(--colorTextSecondary)" }}
                  className="text-sm"
                >
                  {language.TradingAnalytics["At_price"]}
                </p>
                <p className="text-sm">$5171.27</p>
              </div>
              <div className="flex justify-between items-center">
                <p
                  style={{ color: "var(--colorTextSecondary)" }}
                  className="text-sm"
                >
                  {language.TradingAnalytics["Total"]}
                </p>
                <p className="text-sm">-$0.22</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AnimationView>
  );
};

export default TradeDetails;

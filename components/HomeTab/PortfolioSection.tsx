import { ChevronDown } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import SectionHeader from "./SectionHeader";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useAppContext } from "@/lib/AppContext";

function PortfolioSection() {
  const { language } = useAppContext();
  const [openTrades, setOpenTrades] = useState(true);
  return (
    <div className="mb-4">
      <SectionHeader title="Portfolio" showArrow={true} />
      <Card className="mx-4 py-0">
        <CardContent className="p-0">
          <div className="px-4 py-2">
            <button
              className="flex w-full items-center justify-between py-2"
              onClick={() => setOpenTrades(!openTrades)}
            >
              <span
                className="text-sm font-semibold"
                style={{ color: "var(--colorText)" }}
              >
                {language.Home["Open_trades"]}
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  openTrades ? "rotate-0" : "-rotate-90",
                )}
                style={{ color: "var(--colorTextSecondary)" }}
              />
            </button>
            {openTrades && (
              <div className="flex items-center justify-between py-2">
                <div className="flex -space-x-2">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full text-lg"
                    style={{
                      backgroundColor: "var(--colorBackgroundSecondary)",
                      outline: "2px solid var(--colorBackgroundPrimary)",
                    }}
                  >
                    H
                  </div>
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full text-lg"
                    style={{
                      backgroundColor: "var(--colorBackgroundSecondary)",
                      outline: "2px solid var(--colorBackgroundPrimary)",
                    }}
                  >
                    G
                  </div>
                </div>
                <span
                  className="text-sm font-bold"
                  style={{ color: "var(--colorPrimary)" }}
                >
                  +$14.59
                </span>
              </div>
            )}
          </div>
          <div
            className="p-3"
            style={{ backgroundColor: "var(--colorBackgroundSecondary)" }}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">
                  {language.Home["Available_to_trade"]}
                </div>
                <div
                  className="text-xs"
                  style={{ color: "var(--colorTextSecondary)" }}
                >
                  {language.Home["US_Dollar"]}
                </div>
              </div>
              <div className="text-sm font-bold">$1,005.93</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default PortfolioSection;

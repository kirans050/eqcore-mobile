import { Plus } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import SectionHeader from "./SectionHeader";
import { useAppContext } from "@/lib/AppContext";
import { useState } from "react";

function PriceAlertsSection() {
  const { language } = useAppContext();
  const [tabValue, setTabValue] = useState("All");
  return (
    <div className="mb-4">
      <SectionHeader title="Price alerts" showArrow={true} />
      <Card className="mx-4 py-2">
        <CardContent className="p-0">
          <Tabs value={tabValue} onValueChange={setTabValue}>
            <TabsList
              className="mx-4 mt-3 mb-3 w-fit"
              style={{
                background: `var(--form-backgroundColor)`,
              }}
            >
              <TabsTrigger value="All" className="flex-1">
                {language.Home["All"]}
              </TabsTrigger>
              <TabsTrigger value="Triggered" className="flex-1">
                {language.Home["Triggered"]}
              </TabsTrigger>
            </TabsList>
          </Tabs>
          {tabValue == "All" ? (
            <div className="flex items-center justify-between px-4 pb-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <span className="text-2xl">G</span>
                  <span
                    className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: "var(--colorSuccess)",
                      outline: "2px solid var(--colorBackgroundPrimary)",
                    }}
                  />
                </div>
                <div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "var(--colorText)" }}
                  >
                    Gold
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--colorTextSecondary)" }}
                  >
                    1 {language.Home["alert"]}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div
                  className="rounded-lg px-2 py-0.5 text-sm font-bold"
                  style={{
                    backgroundColor: "var(--colorPriceTagNeutral)",
                    color: "var(--colorText)",
                  }}
                >
                  5,180.35
                </div>
                <div
                  className="text-xs font-medium"
                  style={{ color: "var(--colorError)" }}
                >
                  -0.25%
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between px-4 pb-3">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <span className="text-2xl">G</span>
                  <span
                    className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: "var(--colorSuccess)",
                      outline: "2px solid var(--colorBackgroundPrimary)",
                    }}
                  />
                </div>
                <div>
                  <div
                    className="text-sm font-semibold"
                    style={{ color: "var(--colorText)" }}
                  >
                    Gold
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--colorTextSecondary)" }}
                  >
                    1 {language.Home["alert"]}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div
                  className="rounded-lg px-2 py-0.5 text-sm font-bold"
                  style={{
                    backgroundColor: "var(--colorPriceTagNeutral)",
                    color: "var(--colorText)",
                  }}
                >
                  5,180.35
                </div>
                <div
                  className="text-xs font-medium"
                  style={{ color: "var(--colorError)" }}
                >
                  -0.25%
                </div>
              </div>
            </div>
          )}
          <div className="px-4 py-3 flex justify-end">
            <button
              className="flex items-center gap-1 text-sm "
              style={{ color: "var(--colorPrimary)" }}
            >
              {language.Home["Add_alert"]}
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default PriceAlertsSection;

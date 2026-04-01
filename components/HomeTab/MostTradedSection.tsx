import { MostTraded } from "@/types/HomeTab";
import { Card, CardContent } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import SectionHeader from "./SectionHeader";
import { useAppContext } from "@/lib/AppContext";

function MostTradedSection({ mostTraded }: { mostTraded: MostTraded[] }) {
  const { language } = useAppContext();
  return (
    <div className="mb-4">
      <SectionHeader title="Most traded" showArrow={true} />
      <Card className="mx-4 py-2">
        <CardContent className="p-0">
          <Tabs defaultValue="Today">
            <TabsList
              className="mx-4 mt-3 mb-3 w-[calc(100%-32px)]"
              style={{
                background: `var(--form-backgroundColor)`,
              }}
            >
              <TabsTrigger value="Today" className="flex-1">
                {language.Home["Today"]}
              </TabsTrigger>
              <TabsTrigger value="This week" className="flex-1">
                {language.Home["This_week"]}
              </TabsTrigger>
              <TabsTrigger value="This month" className="flex-1">
                {language.Home["This_month"]}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="Today">
              <div className="grid grid-cols-4 gap-3 px-4 pb-4">
                {mostTraded.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col items-center gap-1"
                  >
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-full text-2xl"
                      style={{
                        backgroundColor: "var(--colorBackgroundSecondary)",
                      }}
                    >
                      {item.emoji}
                    </div>
                    <div
                      className="text-center text-xs font-semibold leading-tight"
                      style={{ color: "var(--colorText)" }}
                    >
                      {item.name}
                    </div>
                    <div
                      className="text-xs font-medium"
                      style={{
                        color: item.negative
                          ? "var(--colorError)"
                          : "var(--colorPrimary)",
                      }}
                    >
                      {item.change}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="This week">
              <div className="grid grid-cols-4 gap-3 px-4 pb-4">
                {mostTraded.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col items-center gap-1"
                  >
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-full text-2xl"
                      style={{
                        backgroundColor: "var(--colorBackgroundSecondary)",
                      }}
                    >
                      {item.emoji}
                    </div>
                    <div
                      className="text-center text-xs font-semibold leading-tight"
                      style={{ color: "var(--colorText)" }}
                    >
                      {item.name}
                    </div>
                    <div
                      className="text-xs font-medium"
                      style={{
                        color: item.negative
                          ? "var(--colorError)"
                          : "var(--colorPrimary)",
                      }}
                    >
                      {item.change}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="This month">
              <div className="grid grid-cols-4 gap-3 px-4 pb-4">
                {mostTraded.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col items-center gap-1"
                  >
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-full text-2xl"
                      style={{
                        backgroundColor: "var(--colorBackgroundSecondary)",
                      }}
                    >
                      {item.emoji}
                    </div>
                    <div
                      className="text-center text-xs font-semibold leading-tight"
                      style={{ color: "var(--colorText)" }}
                    >
                      {item.name}
                    </div>
                    <div
                      className="text-xs font-medium"
                      style={{
                        color: item.negative
                          ? "var(--colorError)"
                          : "var(--colorPrimary)",
                      }}
                    >
                      {item.change}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
          <div className="px-4 py-3 text-right">
            <button
              className="text-sm"
              style={{ color: "var(--colorPrimary)" }}
            >
              {language.Home["Show_all"]}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default MostTradedSection;

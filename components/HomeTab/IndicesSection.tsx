import { IndicesData } from "@/types/HomeTab";
import { Card, CardContent } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import SectionHeader from "./SectionHeader";

function IndicesSection({ indicesData }: { indicesData: IndicesData }) {
  return (
    <div className="mb-4">
      <SectionHeader title="Indices" showArrow={false} />
      <Card className="mx-4 py-2">
        <CardContent className="p-0">
          <Tabs defaultValue="America">
            <TabsList
              className="mx-4 mt-3 mb-3 w-[calc(100%-32px)]"
              style={{
                background: `var(--form-backgroundColor)`,
              }}
            >
              {["America", "Europe", "Asia"].map((region) => (
                <TabsTrigger key={region} value={region} className="flex-1">
                  {region}
                </TabsTrigger>
              ))}
            </TabsList>
            {Object.entries(indicesData).map(([region, items]) => (
              <TabsContent key={region} value={region}>
                <div className="flex gap-3 overflow-x-auto px-4 pb-4 hide-scrollbar">
                  {items.map((item, index) => (
                    <div key={index} className="flex mr-1 min-w-fit">
                      <div
                        className="w-1"
                        style={{
                          border: `2px solid ${
                            item.negative
                              ? "var(--colorError)"
                              : "var(--colorPrimary)"
                          }`,
                          borderRadius: "2px",
                        }}
                      ></div>

                      <div className="min-w-fit pl-2 flex flex-col gap-y-1">
                        <p
                          className="text-xs ml-1 wrap-break-word"
                          style={{ color: "var(--colorTextSecondary)" }}
                        >
                          {item.name}
                        </p>
                        <p
                          className="inline-block rounded-md px-1.5 py-0.5 text-sm w-fit"
                          style={{
                            backgroundColor: item.negative
                              ? "var(--colorPriceTagDown)"
                              : "var(--colorPriceTagUp)",
                            color: "var(--colorText)",
                          }}
                        >
                          {item.value}
                        </p>
                        <p
                          className="text-xs font-medium ml-1"
                          style={{
                            color: item.negative
                              ? "var(--colorError)"
                              : "var(--colorPrimary)",
                          }}
                        >
                          {item.change}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

export default IndicesSection;

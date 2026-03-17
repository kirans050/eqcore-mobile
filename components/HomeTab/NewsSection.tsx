import { NewsItem } from "@/types/HomeTab";
import { Card, CardContent } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import SectionHeader from "./SectionHeader";

function NewsSection({ newsItems }: { newsItems: NewsItem[] }) {
  return (
    <div className="mb-4">
      <SectionHeader title="News" showArrow={true} />
      <Card className="mx-4 py-2">
        <CardContent className="p-0">
          <Tabs defaultValue="Latest">
            <TabsList className="mx-4 mt-3 mb-3 w-fit">
              <TabsTrigger value="Latest" className="flex-1">
                Latest
              </TabsTrigger>
              <TabsTrigger value="For you" className="flex-1">
                For you
              </TabsTrigger>
            </TabsList>
            <TabsContent value="Latest">
              <div
                className="px-4"
                style={{ borderColor: "var(--colorBorder)" }}
              >
                {newsItems.map((item, i) => (
                  <div key={i} className="py-3">
                    <p className="text-sm font-semibold leading-snug">
                      {item.breaking && (
                        <span style={{ color: "var(--colorNeutral)" }}>
                          Breaking:{" "}
                        </span>
                      )}
                      {item.title}
                    </p>
                    <p
                      className="mt-1 flex items-center gap-1 text-xs"
                      style={{ color: "var(--colorTextSecondary)" }}
                    >
                      {item.time}
                    </p>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="For you">
              <div
                className="px-4"
                style={{ borderColor: "var(--colorBorder)" }}
              >
                {newsItems.map((item, i) => (
                  <div key={i} className="py-3">
                    <p className="text-sm font-semibold leading-snug">
                      {item.breaking && (
                        <span style={{ color: "var(--colorNeutral)" }}>
                          Breaking:{" "}
                        </span>
                      )}
                      {item.title}
                    </p>
                    <p
                      className="mt-1 flex items-center gap-1 text-xs"
                      style={{ color: "var(--colorTextSecondary)" }}
                    >
                      {item.time}
                    </p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

export default NewsSection;

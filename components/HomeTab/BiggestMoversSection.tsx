import { MoversData } from "@/types/HomeTab";
import { Card, CardContent } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import SectionHeader from "./SectionHeader";
import MoverList from "./MoverList";
import { useAppContext } from "@/lib/AppContext";

function BiggestMoversSection({
  favSparklines,
  movers,
}: {
  favSparklines: number[];
  movers: MoversData;
}) {
  const { language } = useAppContext();
  return (
    <div className="mb-4">
      <SectionHeader title="Biggest movers" showArrow={true} />
      <Card className="mx-4 py-2">
        <CardContent className="p-0">
          <Tabs defaultValue="Top risers">
            <TabsList
              className="mx-4 mt-3 mb-3 w-fit"
              style={{
                background: `var(--form-backgroundColor)`,
              }}
            >
              <TabsTrigger value="Top risers" className="flex-1">
                {language.Home["Top_risers"]}
              </TabsTrigger>
              <TabsTrigger value="Top fallers" className="flex-1">
                {language.Home["Top_fallers"]}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="Top risers">
              <MoverList
                items={movers["Top risers"]}
                favSparklines={favSparklines}
              />
            </TabsContent>
            <TabsContent value="Top fallers">
              <MoverList
                items={movers["Top fallers"]}
                favSparklines={favSparklines}
              />
            </TabsContent>
          </Tabs>
          <div className="px-4 py-3 text-right">
            <button
              className="text-sm"
              style={{ color: "var(--colorPrimary)" }}
            >
              {language.Home["Show all"]}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
export default BiggestMoversSection;

import { VolatileItem } from "@/types/HomeTab";
import AreaChart from "../common/AreaChart";
import { Card, CardContent } from "../ui/card";
import SectionHeader from "./SectionHeader";

function MostVolatileSection({
  volatile,
  favSparklines,
}: {
  volatile: VolatileItem[];
  favSparklines: number[];
}) {
  return (
    <div className="mb-4">
      <SectionHeader title="Most volatile" showArrow={true} />
      <Card className="mx-4 py-2">
        <CardContent className="p-0">
          <div className="px-4">
            {volatile.map((item, i) => (
              <div key={item.name} className="flex items-center py-3">
                <div className="flex gap-3 items-center w-3/5">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                    style={{
                      backgroundColor: "var(--colorBackgroundSecondary)",
                      color: "var(--colorTextSecondary)",
                    }}
                  >
                    {item.ticker}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className="truncate text-sm font-semibold"
                      style={{ color: "var(--colorText)" }}
                    >
                      {item.name}
                    </p>
                    {item.closed && (
                      <p
                        className="flex items-center gap-1 text-xs"
                        style={{ color: "var(--colorTextSecondary)" }}
                      >
                        <span>🔒</span> Closed
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex gap-3 items-center w-2/5 justify-between">
                  <div className="w-3/5">
                    <AreaChart data={favSparklines} negative={true} />
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{item.price}</p>
                    <p
                      className="text-xs "
                      style={{
                        color:
                          item.change === "0%"
                            ? "var(--colorNeutral)"
                            : "var(--colorSuccess)",
                      }}
                    >
                      {item.change}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="px-4 py-3 text-right">
            <button
              className="text-sm"
              style={{ color: "var(--colorPrimary)" }}
            >
              Show all
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default MostVolatileSection;

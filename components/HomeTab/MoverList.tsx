import { MoversItem } from "@/types/HomeTab";
import AreaChart from "../common/AreaChart";
import { Lock } from "lucide-react";

function MoverList({
  items,
  favSparklines,
}: {
  items: MoversItem[];
  favSparklines: number[];
}) {
  return (
    <div className="px-4">
      {items.map((item, i) => (
        <div key={item.name} className="flex py-3">
          <div className="flex items-center w-3/5 gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-bold"
              style={{ backgroundColor: "var(--colorBackgroundSecondary)" }}
            >
              {item.emoji}
            </div>
            <div className="min-w-0 flex-1">
              <p
                className="truncate text-sm font-semibold"
                style={{ color: "var(--colorText)" }}
              >
                {item.name}
              </p>
              {"closed" in item && item.closed && (
                <div
                  className="flex items-center gap-1 text-xs"
                  style={{ color: "var(--colorTextSecondary)" }}
                >
                  <Lock size={10} /> Closed
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between w-2/5">
            <div className="w-3/5">
              <AreaChart data={favSparklines} negative={true} />
            </div>
            <div className="text-right">
              <p
                className="rounded-lg px-2 py-0.5 text-sm"
                style={{
                  backgroundColor: "var(--colorPriceTagDown)",
                }}
              >
                {item.price}
              </p>
              <p
                className="text-xs"
                style={{
                  color: item.change.startsWith("+")
                    ? "var(--colorPrimary)"
                    : item.change === "0%"
                      ? "var(--colorNeutral)"
                      : "var(--colorError)",
                }}
              >
                {item.change}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
export default MoverList;

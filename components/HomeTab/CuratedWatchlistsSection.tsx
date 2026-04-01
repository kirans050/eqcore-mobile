import { ChevronDown, ChevronRight } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import { cn } from "@/lib/utils";
import SectionHeader from "./SectionHeader";
import { Watchlist } from "@/types/HomeTab";
import { useAppContext } from "@/lib/AppContext";

function CuratedWatchlistsSection({ watchlists }: { watchlists: Watchlist[] }) {
  const { language } = useAppContext();
  return (
    <div className="mb-4">
      <SectionHeader title="Curated watchlists" showArrow={true} />
      <div className="flex gap-3 overflow-x-auto mx-4 hide-scrollbar">
        {watchlists
          .filter((item, index) => {
            return index < 3;
          })
          .map((w) => (
            <Card
              key={w.name}
              className={cn(
                "relative h-24 min-w-40 shrink-0 overflow-hidden rounded-2xl bg-linear-to-br",
                w.bg,
              )}
            >
              <CardContent>
                <div className="absolute inset-0 flex items-end p-3">
                  <span className="text-sm font-bold text-white drop-shadow">
                    {w.name}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        <Card
          className={cn(
            "relative h-24 min-w-40 shrink-0 overflow-hidden rounded-2xl bg-linear-to-br",
          )}
        >
          <CardContent>
            <div className="flex flex-col items-center justify-center">
              <ChevronRight
                className="h-6 w-6"
                style={{ color: "var(--colorTextSecondary)" }}
              />
              <p className="text-sm drop-shadow">{language.Home["View_all"]}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default CuratedWatchlistsSection;

import { CircleUserRound } from "lucide-react";
import { Card, CardContent, CardFooter } from "../ui/card";
import SectionHeader from "./SectionHeader";
import AreaChart from "../common/AreaChart";
import { FavouritesItem } from "@/types/HomeTab";

function FavouritesSection({
  favourites,
  favSparklines,
}: {
  favourites: FavouritesItem[];
  favSparklines: number[];
}) {
  return (
    <div className="mb-4">
      <SectionHeader title="Favourites" showArrow={true} />
      <div className="flex gap-x-3 overflow-x-auto hide-scrollbar mx-4">
        {favourites.map((item, i) => (
          <Card key={i} className="w-40 shrink-0 pb-0">
            <CardContent className="flex flex-col items-center">
              <CircleUserRound />
              <p className="mb-0.5 text-sm truncate w-full text-center">
                {item.name}
              </p>
              <p
                className="mb-0.5 inline-block rounded-md px-2 py-0.5 text-sm"
                style={{
                  backgroundColor: item.negative
                    ? "var(--colorPriceTagDown)"
                    : "var(--colorPriceTagNeutral)",
                }}
              >
                {item.price}
              </p>
              <p
                className="text-xs"
                style={{
                  color: item.negative
                    ? "var(--colorError)"
                    : "var(--colorSuccess)",
                }}
              >
                {item.change}
              </p>
            </CardContent>
            <CardFooter className="p-0 m-0">
              <div className="w-40">
                <AreaChart data={favSparklines} negative={item.negative} />
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default FavouritesSection;

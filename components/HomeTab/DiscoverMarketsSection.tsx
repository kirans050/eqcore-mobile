import { DiscoverMarket } from "@/types/HomeTab";
import SectionHeader from "./SectionHeader";

function DiscoverMarketsSection({ markets }: { markets: DiscoverMarket[] }) {
  return (
    <div className="mb-4">
      <SectionHeader title="Discover markets" showArrow={true} />
      <div className="grid grid-cols-2 gap-2 mx-4">
        {markets.map((m) => (
          <div key={m.name} className="flex items-center gap-x-2">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-lg text-xl"
              style={{ backgroundColor: "var(--colorBorder)" }}
            >
              {m.emoji}
            </span>
            <p>{m.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DiscoverMarketsSection;

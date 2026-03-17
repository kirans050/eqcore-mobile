import { ChevronDown } from "lucide-react";

function SectionHeader({
  title,
  showArrow,
}: {
  title: string;
  showArrow: boolean;
}) {
  return (
    <div className="flex items-center justify-between px-10 py-3 bg-transparent">
      <h2 className="text-base font-bold" style={{ color: "var(--colorText)" }}>
        {title}
      </h2>
      {showArrow && (
        <ChevronDown
          className="h-4 w-4 -rotate-90"
          style={{ color: "var(--colorTextSecondary)" }}
        />
      )}
    </div>
  );
}

export default SectionHeader;

import type { Allocation } from "../types/band";
import { COLORS } from "../utils/colors";

const LABELS: Record<Allocation, string> = {
  federal: "Federal",
  "non-federal": "Non-federal",
  shared: "Shared",
};

function Legend() {
  const allocations = Object.keys(LABELS) as Allocation[];

  return (
    <div style={{ display: "flex", gap: 16, fontSize: 14, margin: "8px 0" }}>
      {allocations.map((allocation) => (
        <div key={allocation} style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span
            style={{
              width: 12,
              height: 12,
              background: COLORS[allocation],
              borderRadius: 2,
              display: "inline-block",
            }}
          />
          {LABELS[allocation]}
        </div>
      ))}
    </div>
  );
}

export default Legend;
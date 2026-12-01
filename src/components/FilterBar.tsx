import type { Service } from "../types/band";
import { SERVICES } from "../utils/services";

type Props = {
  active: Service | null;
  onChange: (service: Service | null) => void;
};

function FilterBar({ active, onChange }: Props) {
return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "12px 0" }}>
      <button onClick={() => onChange(null)}
        style={{ fontWeight: active === null ? 700 : 400 }}>All</button>
      {SERVICES.map((service) => (
        <button key={service} onClick={() => onChange(service)}
        style={{ fontWeight: active === service ? 700 : 400 }}>
          {service}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
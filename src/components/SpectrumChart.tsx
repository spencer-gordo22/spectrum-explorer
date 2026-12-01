import type { Band } from "../types/band";
import { scaleX } from "../utils/scale";
import { COLORS } from "../utils/colors";

type Props = {
  bands: Band[];
  selectedId: string | null;
  onSelect: (band: Band | null) => void;
};

const WIDTH = 800;
const HEIGHT = 100;

const TICKS = [
  { mhz: 30, label: "30 MHz" },
  { mhz: 100, label: "100 MHz" },
  { mhz: 300, label: "300 MHz" },
  { mhz: 1000, label: "1 GHz" },
  { mhz: 3000, label: "3 GHz" },
];

function SpectrumChart({ bands, selectedId, onSelect }: Props) {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} width="100%">
      <rect x={0} y={10} width={WIDTH} height={60} fill="#eeeeee" onClick={() => onSelect(null)}/>
      {bands.map((band) => {
        const x = scaleX(band.startMHz, WIDTH);
        const width = Math.max(scaleX(band.endMHz, WIDTH) - x, 3);
        return (
          <rect
            key={band.id}
            x={x}
            y={10}
            width={width}
            height={60}
            fill={COLORS[band.allocation]}
            opacity={selectedId === null || band.id === selectedId ? 1 : 0.3}
            onClick={() => onSelect(band)}
            style={{ cursor: "pointer" }}
          />
        );
      })}
      {TICKS.map((tick, i) => {
        const x = scaleX(tick.mhz, WIDTH);
        return (
          <g key={tick.mhz}>
            <line x1={x} y1={72} x2={x} y2={78} stroke="currentColor" />
            <text
              x={x}
              y={94}
              fontSize={12}
              fill="currentColor"
              textAnchor={i === 0 ? "start" : i === TICKS.length - 1 ? "end" : "middle"}
            >
              {tick.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default SpectrumChart;

import type { Band, Allocation } from "../types/band";
import { scaleX } from "../utils/scale";

type Props = {
  bands: Band[];
  onSelect: (band: Band) => void;
};

const WIDTH = 800;
const HEIGHT = 100;

const COLORS: Record<Allocation, string> = {
  federal: "#D85A30",
  "non-federal": "#1D9E75",
  shared: "#7F77DD",
};

const TICKS = [
  { mhz: 30, label: "30 MHz" },
  { mhz: 100, label: "100 MHz" },
  { mhz: 300, label: "300 MHz" },
  { mhz: 1000, label: "1 GHz" },
  { mhz: 3000, label: "3 GHz" },
];

function SpectrumChart({ bands, onSelect }: Props) {
  return (
    <svg width={WIDTH} height={HEIGHT}>
      {bands.map((band) => {
        const x = scaleX(band.startMHz, WIDTH);
        const width = scaleX(band.endMHz, WIDTH) - scaleX(band.startMHz, WIDTH);
        return (
          <rect
            key={band.id}
            x={x}
            y={10}
            width={width}
            height={60}
            fill={COLORS[band.allocation]}
            onClick={() => onSelect(band)}
            style={{ cursor: "pointer" }}
          />
        );
      })}
      {TICKS.map((tick, i) => {
        const x = scaleX(tick.mhz, WIDTH);
        return (
          <g key={tick.mhz}>
            <line x1={x} y1={72} x2={x} y2={78} stroke="#888" />
            <text
              x={x}
              y={94}
              fontSize={12}
              fill="#888"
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

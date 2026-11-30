// TODO: implement SpectrumChart
import type { Band, Allocation } from "../types/band";
import { scaleX } from "../utils/scale";

type Props = {
  bands: Band[];
  onSelect: (band: Band) => void;
};

const WIDTH = 800;
const HEIGHT = 80;

const COLORS: Record<Allocation, string> = {
  federal: "#D85A30",
  "non-federal": "#1D9E75",
  shared: "#7F77DD",
};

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
    </svg>
  );
}

export default SpectrumChart;

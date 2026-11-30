import bandsData from "./data/bands.json";
import type { Band } from "./types/band";

const bands = bandsData as Band[];

function App() {
  return (
    <div>
      <h1>Spectrum Explorer</h1>
      <ul>
        {bands.map((band) => (
          <li key={band.id}>
            {band.startMHz}–{band.endMHz} MHz · {band.allocation} · {band.services.join(", ")}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

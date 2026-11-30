import { useState } from "react";
import bandsData from "./data/bands.json";
import type { Band } from "./types/band";
import SpectrumChart from "./components/SpectrumChart";
import BandDetails from "./components/BandDetails";

const bands = bandsData as Band[];

function App() {
  const [selectedBand, setSelectedBand] = useState<Band | null>(null);

  return (
    <div>
      <h1>Spectrum Explorer</h1>
      <SpectrumChart bands={bands} onSelect={setSelectedBand} />
      <BandDetails band={selectedBand} />
    </div>
  );
}

export default App;

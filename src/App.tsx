import { useState } from "react";
import bandsData from "./data/bands.json";
import type { Band, Service } from "./types/band";
import SpectrumChart from "./components/SpectrumChart";
import Legend from "./components/Legend";
import BandDetails from "./components/BandDetails";
import FilterBar from "./components/FilterBar";

const bands = bandsData as Band[];

function App() {
  const [selectedBand, setSelectedBand] = useState<Band | null>(null);
  const [activeService, setActiveService] = useState<Service | null>(null);
  const visibleBands =
  activeService === null
    ? bands
    : bands.filter((band) => band.services.includes(activeService));

  return (
    <div>
      <h1>Spectrum Explorer</h1>
      <FilterBar active={activeService} onChange={setActiveService} />
      <SpectrumChart bands={visibleBands} selectedId={selectedBand?.id ?? null} onSelect={setSelectedBand} />
      <Legend />
      <BandDetails band={selectedBand} />
    </div>
  );
}

export default App;

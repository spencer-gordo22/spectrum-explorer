// TODO: implement BandDetails
import type { Band } from "../types/band";

type Props = {
  band: Band | null;
};

function BandDetails({ band }: Props) {
  if (band == null) {
    return <p>Click a band to see its details.</p>;
  }

  return (
    <div>
      <h2>{band.startMHz}-{band.endMHz} MHz</h2>
      <p>Allocation: {band.allocation}</p>
      <p>Services: {band.services.join(", ")}</p>
      {band.notes && <p>{band.notes}</p>}
    </div>
  );
}

export default BandDetails;

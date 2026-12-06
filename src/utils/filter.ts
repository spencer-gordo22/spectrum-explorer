import type { Band, Service } from "../types/band";

export function filterByService(bands: Band[], service: Service | null): Band[] {
  if (service === null) return bands;
  return bands.filter((band) => band.services.includes(service));
}

export function findBandAt(bands: Band[], mhz: number): Band | undefined {
  return bands.find((band) => mhz >= band.startMHz && mhz <= band.endMHz);
}
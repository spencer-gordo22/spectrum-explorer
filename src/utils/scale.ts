// TODO: log-scale frequency to x position
const MIN_MHZ = 30;
const MAX_MHZ = 3000;

export function scaleX(mhz: number, width: number): number {
  const min = Math.log10(MIN_MHZ);
  const max = Math.log10(MAX_MHZ);
  const fraction = (Math.log10(mhz) - min) / (max - min);
  return fraction * width;
}
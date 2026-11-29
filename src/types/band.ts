// TODO: define Band type
export type Service =
  | "mobile"
  | "fixed"
  | "broadcasting"
  | "radiolocation"
  | "radionavigation"
  | "aeronautical"
  | "maritime"
  | "satellite"
  | "amateur"
  | "radio-astronomy";

export type Allocation = "federal" | "non-federal" | "shared";

export type Band = {
  id: string;
  startMHz: number;
  endMHz: number;
  services: Service[];
  allocation: Allocation;
  notes?: string;
};
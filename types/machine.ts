export type MachineStatus = 'available' | 'in_use' | 'offline';

export type MachineType = 'washer' | 'dryer';

export interface Machine {
  id: string;
  name: string;
  locationId: string | null;
  position?: {
    x: number;
    y: number;
  } | null;
  status: MachineStatus;
  type: MachineType;
  notes?: string;
}

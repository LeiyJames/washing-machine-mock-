export interface UsageLog {
  id: string;
  machineId: string;
  startedAt: string; // ISO string
  endedAt: string; // ISO string
  durationMinutes: number;
  notes?: string;
}

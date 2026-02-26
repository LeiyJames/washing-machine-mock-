export type BookingStatus = 'upcoming' | 'active' | 'done' | 'cancelled';

export interface Booking {
  id: string;
  machineId: string;
  userName: string;
  startTime: string; // ISO string
  endTime: string; // ISO string
  status: BookingStatus;
  createdAt: string; // ISO string
  notes?: string;
}

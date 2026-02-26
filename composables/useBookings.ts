import { ref } from 'vue';
import type { Booking, BookingStatus } from '~/types/booking';
import { getLocalItem, setLocalItem } from '~/utils/storage';

const BOOKINGS_KEY = 'washing-bookings';

const bookings = ref<Booking[]>(getLocalItem<Booking[]>(BOOKINGS_KEY, []));

function persist() {
  setLocalItem(BOOKINGS_KEY, bookings.value);
}

export function useBookings() {
  const createBooking = (payload: Omit<Booking, 'id' | 'status' | 'createdAt'> & {
    status?: BookingStatus;
    notes?: string;
  }) => {
    const id = `b-${Date.now()}`;
    const booking: Booking = {
      id,
      machineId: payload.machineId,
      userName: payload.userName,
      startTime: payload.startTime,
      endTime: payload.endTime,
      status: payload.status ?? 'upcoming',
      createdAt: new Date().toISOString(),
      notes: payload.notes
    };
    bookings.value.push(booking);
    persist();
    return booking;
  };

  const updateBooking = (id: string, changes: Partial<Omit<Booking, 'id'>>) => {
    const idx = bookings.value.findIndex((b) => b.id === id);
    if (idx === -1) return;
    bookings.value[idx] = { ...bookings.value[idx], ...changes };
    persist();
  };

  const setStatus = (id: string, status: BookingStatus) => {
    updateBooking(id, { status });
  };

  const forMachine = (machineId: string) =>
    bookings.value.filter((b) => b.machineId === machineId);

  return {
    bookings,
    createBooking,
    updateBooking,
    setStatus,
    forMachine
  };
}

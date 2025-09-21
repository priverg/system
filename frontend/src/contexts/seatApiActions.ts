import { Dispatch } from 'react';
import { fetchSeats, holdSeats, subscribeToSeatUpdates } from '../api/seatService';
import { createBooking } from '../api/bookingService';
import { SeatDTO } from '../api/models';

// Reuse the Action types from SeatBookingContext by mirroring
type Action =
  | { type: 'SET_SEATS'; seats: any[] }
  | { type: 'TOGGLE_SEAT'; seatId: string }
  | { type: 'CLEAR_SELECTION' }
  | { type: 'SET_LOADING'; value: boolean }
  | { type: 'SET_ERROR'; error?: string };

export const loadSeats = async (dispatch: Dispatch<Action>, eventId: string) => {
  dispatch({ type: 'SET_LOADING', value: true });
  try {
    const seats: SeatDTO[] = await fetchSeats(eventId);
    // map DTOs if needed
    dispatch({ type: 'SET_SEATS', seats });
  } catch (err: any) {
    dispatch({ type: 'SET_ERROR', error: err?.message || '좌석을 불러오지 못했습니다.' });
  } finally {
    dispatch({ type: 'SET_LOADING', value: false });
  }
};

export const reserveSelectedSeats = async (dispatch: Dispatch<Action>, eventId: string, seatIds: string[]) => {
  dispatch({ type: 'SET_LOADING', value: true });
  try {
    const reservation = await holdSeats(eventId, seatIds);
    // After hold, you might refresh seat list from server
    const heldSeatIds = reservation.heldSeats.map((s) => s.id);
    // Optimistic: set held seats as occupied/held in client
    const updatedSeats = reservation.heldSeats;
    dispatch({ type: 'SET_SEATS', seats: updatedSeats });
    return reservation;
  } catch (err: any) {
    dispatch({ type: 'SET_ERROR', error: err?.message || '좌석을 예약할 수 없습니다.' });
    throw err;
  } finally {
    dispatch({ type: 'SET_LOADING', value: false });
  }
};

export const checkout = async (dispatch: Dispatch<Action>, payload: { eventId: string; seatIds: string[]; paymentMethodId?: string }) => {
  dispatch({ type: 'SET_LOADING', value: true });
  try {
    const booking = await createBooking({ eventId: payload.eventId, seatIds: payload.seatIds, paymentMethodId: payload.paymentMethodId });
    // On success clear selection
    dispatch({ type: 'CLEAR_SELECTION' });
    return booking;
  } catch (err: any) {
    dispatch({ type: 'SET_ERROR', error: err?.message || '결제 또는 예약에 실패했습니다.' });
    throw err;
  } finally {
    dispatch({ type: 'SET_LOADING', value: false });
  }
};

export const subscribeSeatsRealtime = (eventId: string, onUpdate: (seats: SeatDTO[]) => void) => {
  const es = subscribeToSeatUpdates(eventId, (payload) => {
    if (Array.isArray(payload.seats)) onUpdate(payload.seats);
  }, (err) => {
    console.warn('Seat updates stream error', err);
  });
  return es;
};

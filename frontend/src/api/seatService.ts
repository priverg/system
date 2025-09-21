import apiClient from './apiClient';
import { SeatDTO, ReservationResponse, ApiError } from './models';

export const fetchSeats = async (eventId: string): Promise<SeatDTO[]> => {
  try {
    const res = await apiClient.get<SeatDTO[]>(`/events/${eventId}/seats`);
    return res.data;
  } catch (e) {
    throw e as ApiError;
  }
};

export const holdSeats = async (eventId: string, seatIds: string[]): Promise<ReservationResponse> => {
  try {
    const res = await apiClient.post<ReservationResponse>(`/events/${eventId}/reserve`, { seatIds });
    return res.data;
  } catch (e) {
    throw e as ApiError;
  }
};

// Real-time updates via Server-Sent Events (fallback friendly)
export const subscribeToSeatUpdates = (
  eventId: string,
  onMessage: (data: any) => void,
  onError?: (err: any) => void
): EventSource | null => {
  if (typeof EventSource === 'undefined') return null;
  try {
    const es = new EventSource(`${apiClient.defaults.baseURL}/events/${eventId}/seats/stream`);
    es.onmessage = (evt) => {
      try {
        const payload = JSON.parse(evt.data);
        onMessage(payload);
      } catch (err) {
        // ignore parse errors
      }
    };
    es.onerror = (err) => {
      onError?.(err);
    };
    return es;
  } catch (err) {
    onError?.(err);
    return null;
  }
};

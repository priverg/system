import apiClient from './apiClient';
import { BookingRequest, BookingResponse, ApiError } from './models';

export const createBooking = async (payload: BookingRequest): Promise<BookingResponse> => {
  try {
    const res = await apiClient.post<BookingResponse>('/bookings', payload);
    return res.data;
  } catch (e) {
    throw e as ApiError;
  }
};

export const getBooking = async (bookingId: string): Promise<BookingResponse> => {
  try {
    const res = await apiClient.get<BookingResponse>(`/bookings/${bookingId}`);
    return res.data;
  } catch (e) {
    throw e as ApiError;
  }
};

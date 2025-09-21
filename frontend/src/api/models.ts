export type SeatStatus = 'available' | 'selected' | 'occupied' | 'held';

export interface SeatDTO {
  id: string;
  label: string;
  status: 'available' | 'occupied' | 'held';
  price: number;
}

export interface Seat extends SeatDTO {
  // local-only fields if needed
}

export interface BookingRequest {
  eventId: string;
  seatIds: string[];
  paymentMethodId?: string;
  // additional metadata
}

export interface BookingResponse {
  bookingId: string;
  status: 'confirmed' | 'pending' | 'failed';
  totalAmount: number;
}

export interface ReservationResponse {
  reservationId: string;
  expiresAt: string; // ISO
  heldSeats: SeatDTO[];
}

export interface ApiError {
  status: number;
  message?: string;
  data?: any;
}

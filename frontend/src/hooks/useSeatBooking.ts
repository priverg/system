import { useSeatBooking as useSB } from './types';
import { useSeatBooking as _useSeatBooking } from './SeatBookingContext';

// Lightweight wrapper re-export for convenient import paths
export const useSeatBooking = _useSeatBooking;

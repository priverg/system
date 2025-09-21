import React, { createContext, useReducer, useContext, ReactNode, Dispatch } from 'react';

type SeatStatus = 'available' | 'selected' | 'occupied';

type Seat = {
  id: string;
  label: string;
  status: SeatStatus;
  price: number;
};

type BookingState = {
  seats: Seat[];
  // kept for potential future extension
  user?: { id: string; name: string };
  isLoading: boolean;
  error?: string;
};

type Action =
  | { type: 'SET_SEATS'; seats: Seat[] }
  | { type: 'TOGGLE_SEAT'; seatId: string }
  | { type: 'CLEAR_SELECTION' }
  | { type: 'SET_LOADING'; value: boolean }
  | { type: 'SET_ERROR'; error?: string };

const generateInitialSeats = (): Seat[] => {
  const rows = ['A','B','C','D','E'];
  const seatsPerRow = 10;
  const price = 10000;
  const seats: Seat[] = [];
  for (const r of rows) {
    for (let i = 1; i <= seatsPerRow; i++) {
      seats.push({ id: `${r}${i}`, label: `${r}${i}`, status: 'available', price });
    }
  }
  // simulate some occupied seats
  for (let k = 0; k < 6; k++) {
    const idx = Math.floor(Math.random() * seats.length);
    seats[idx].status = 'occupied';
  }
  return seats;
};

const initialState: BookingState = {
  seats: generateInitialSeats(),
  isLoading: false,
};

const SeatBookingContext = createContext<
  | { state: BookingState; dispatch: Dispatch<Action>; selectSeat: (id: string) => void }
  | undefined
>(undefined);

const reducer = (state: BookingState, action: Action): BookingState => {
  switch (action.type) {
    case 'SET_SEATS': {
      return { ...state, seats: action.seats };
    }
    case 'TOGGLE_SEAT': {
      const seats = state.seats.map((s) => {
        if (s.id !== action.seatId) return s;
        if (s.status === 'occupied') return s;
        const newStatus = s.status === 'selected' ? 'available' : 'selected';
        return { ...s, status: newStatus };
      });
      return { ...state, seats };
    }
    case 'CLEAR_SELECTION': {
      const seats = state.seats.map((s) => (s.status === 'selected' ? { ...s, status: 'available' } : s));
      return { ...state, seats };
    }
    case 'SET_LOADING': {
      return { ...state, isLoading: action.value };
    }
    case 'SET_ERROR': {
      return { ...state, error: action.error };
    }
    default:
      return state;
  }
};

export const SeatBookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const selectSeat = (id: string) => {
    dispatch({ type: 'TOGGLE_SEAT', seatId: id });
  };

  // Expose state and actions
  const value = { state, dispatch, selectSeat as any } as const;
  // eslint-disable-next-line react/display-name
  return <SeatBookingContext.Provider value={value}>{children}</SeatBookingContext.Provider>;
};

export const useSeatBooking = () => {
  const ctx = useContext(SeatBookingContext);
  if (!ctx) throw new Error('SeatBooking context not found. Make sure to wrap your component tree with SeatBookingProvider.');
  // Provide a friendly API surface
  return {
    state: ctx.state,
    dispatch: ctx.dispatch,
    selectSeat: (id: string) => ctx.selectSeat(id),
  };
};

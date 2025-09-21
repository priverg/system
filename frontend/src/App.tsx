import React from 'react';
import { SeatBookingProvider, useSeatBooking } from './contexts/SeatBookingContext';
import { SeatMap } from './components/SeatMap';
import { CheckoutPanel } from './components/CheckoutPanel';

// Root app bootstrap for a simple seat booking UI using Context + Reducer state management

const BookingView: React.FC = () => {
  const { state, selectSeat } = useSeatBooking();
  // If seats are not loaded yet, show a loader placeholder
  const seats = state.seats;

  return (
    <div style={{ display: 'flex', gap: 20, padding: 20 }}>
      <section style={{ flex: 1 }} aria-label="Seat selection">
        <h2>Seat Reservation</h2>
        <SeatMap seats={seats} onToggle={selectSeat} />
      </section>
      <section style={{ width: 320 }} aria-label="Checkout panel">
        <CheckoutPanel />
      </section>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <SeatBookingProvider>
      <BookingView />
    </SeatBookingProvider>
  );
};

export default App;

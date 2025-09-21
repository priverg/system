import React from 'react';
import { Seat, useSeatBooking } from '../contexts/SeatBookingContext';

export const CheckoutPanel: React.FC = () => {
  const { state, selectSeat } = useSeatBooking();
  const selectedSeats = state.seats.filter((s) => s.status === 'selected');
  const total = selectedSeats.reduce((acc, s) => acc + s.price, 0);

  const handlePay = () => {
    alert('결제 시뮬레이션: 결제가 완료되었습니다.');
  };

  return (
    <aside style={{ padding: 12, border: '1px solid #ddd', borderRadius: 8 }}>
      <h3>Checkout</h3>
      {selectedSeats.length === 0 ? (
        <p>좌석을 선택해 주세요.</p>
      ) : (
        <ul style={{ paddingLeft: 20 }}>
          {selectedSeats.map((seat) => (
            <li key={seat.id}>
              {seat.label} - {seat.price.toLocaleString()}원
            </li>
          ))}
        </ul>
      )}
      <div style={{ marginTop: 8, fontWeight: 'bold' }}>Total: {total.toLocaleString()}원</div>
      <button
        style={{ marginTop: 12, padding: '8px 12px' }}
        onClick={handlePay}
        disabled={selectedSeats.length === 0}
      >
        결제 진행
      </button>
    </aside>
  );
};

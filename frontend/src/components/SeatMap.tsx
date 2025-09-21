import React from 'react';
import { Seat, useSeatBooking } from '../contexts/SeatBookingContext';

type Props = {
  seats: Seat[];
  onToggle?: (id: string) => void;
};

export const SeatMap: React.FC<Props> = ({ seats, onToggle }) => {
  const defaultOnToggle = (id: string) => {
    onToggle?.(id);
  };

  // Simple grid: 5 rows x 10 seats visually
  const gridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(10, 1fr)',
    gap: '6px',
  };

  const seatStyle = (s: Seat): React.CSSProperties => {
    const base: React.CSSProperties = {
      height: 34,
      borderRadius: 6,
      border: '1px solid #ccc',
      cursor: s.status === 'occupied' ? 'not-allowed' : 'pointer',
    };
    if (s.status === 'available') {
      base.background = '#e0f7fa';
    } else if (s.status === 'selected') {
      base.background = '#80deea';
    } else {
      base.background = '#eeeeee';
    }
    return base;
  };

  return (
    <div style={gridStyle} aria-label="Seat map">
      {seats.map((s) => (
        <button
          key={s.id}
          style={seatStyle(s)}
          disabled={s.status === 'occupied'}
          onClick={() => defaultOnToggle(s.id)}
          aria-pressed={s.status === 'selected'}
          title={`${s.label} - ${s.status}`}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
};

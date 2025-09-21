package com.example.seatbooking.domain.service;

import com.example.seatbooking.domain.Seat;
import com.example.seatbooking.exception.SeatUnavailableException;
import com.example.seatbooking.repository.SeatRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class SeatReservationService {
    private final SeatRepository seatRepository;

    /**
     * Reserve seats with DB-level pessimistic locks to prevent concurrent double-booking.
     * This method is transactional and will throw SeatUnavailableException if any seat is not available.
     */
    @Transactional
    public List<Seat> reserveSeats(Long eventId, List<Long> seatIds) {
        List<Seat> seats = seatRepository.findAllByIdForUpdate(seatIds, eventId);

        // check if all requested seats were fetched
        if (seats.size() != seatIds.size()) {
            throw new SeatUnavailableException("One or more seats do not exist for the given event.");
        }

        List<Long> unavailable = seats.stream()
                .filter(s -> s.getStatus() != com.example.seatbooking.domain.SeatStatus.AVAILABLE)
                .map(Seat::getId)
                .collect(Collectors.toList());

        if (!unavailable.isEmpty()) {
            throw new SeatUnavailableException("Seats unavailable: " + unavailable);
        }

        seats.forEach(s -> s.setStatus(com.example.seatbooking.domain.SeatStatus.RESERVED));
        seatRepository.saveAll(seats);
        return seats;
    }

    @Transactional
    public void confirmBooking(List<Seat> seats) {
        seats.forEach(s -> s.setStatus(com.example.seatbooking.domain.SeatStatus.BOOKED));
        seatRepository.saveAll(seats);
    }

    @Transactional
    public void releaseSeats(List<Seat> seats) {
        seats.forEach(s -> s.setStatus(com.example.seatbooking.domain.SeatStatus.AVAILABLE));
        seatRepository.saveAll(seats);
    }
}

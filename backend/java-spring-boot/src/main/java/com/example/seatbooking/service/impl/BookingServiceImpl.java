package com.example.seatbooking.service.impl;

import com.example.seatbooking.domain.*;
import com.example.seatbooking.domain.service.SeatReservationService;
import com.example.seatbooking.dto.requests.CreateBookingRequest;
import com.example.seatbooking.dto.responses.BookingResponse;
import com.example.seatbooking.exception.SeatUnavailableException;
import com.example.seatbooking.repository.BookingRepository;
import com.example.seatbooking.repository.SeatRepository;
import com.example.seatbooking.service.BookingService;
import com.example.seatbooking.service.PaymentService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {
    private final BookingRepository bookingRepository;
    private final SeatRepository seatRepository;
    private final SeatReservationService seatReservationService;
    private final PaymentService paymentService;

    @Override
    @Transactional
    public BookingResponse createBooking(CreateBookingRequest request) {
        // Reserve seats (pessimistic lock)
        List<Seat> reservedSeats = seatReservationService.reserveSeats(request.getEventId(), request.getSeatIds());

        // create booking entity
        Booking booking = Booking.builder()
                .userId(request.getUserId())
                .eventId(request.getEventId())
                .totalAmountCents(request.getTotalAmountCents())
                .status(BookingStatus.PENDING)
                .build();

        for (Seat s : reservedSeats) {
            BookingSeat bs = BookingSeat.builder().booking(booking).seat(s).build();
            booking.getSeats().add(bs);
        }

        Booking saved = bookingRepository.save(booking);

        // process payment (external)
        boolean paid = paymentService.processPayment(saved, request.getPaymentMethod(), request.getTotalAmountCents());

        if (!paid) {
            // rollback reservation
            seatReservationService.releaseSeats(reservedSeats);
            saved.setStatus(BookingStatus.CANCELLED);
            bookingRepository.save(saved);
            throw new RuntimeException("Payment failed");
        }

        // confirm booking
        seatReservationService.confirmBooking(reservedSeats);
        saved.setStatus(BookingStatus.CONFIRMED);
        bookingRepository.save(saved);

        return BookingResponse.builder()
                .bookingId(saved.getId())
                .status(saved.getStatus().name())
                .seatIds(saved.getSeats().stream().map(bs -> bs.getSeat().getId()).collect(Collectors.toList()))
                .build();
    }

    @Override
    public BookingResponse getBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId).orElseThrow(() -> new RuntimeException("Booking not found"));
        List<Long> seats = booking.getSeats().stream().map(bs -> bs.getSeat().getId()).collect(Collectors.toList());
        return BookingResponse.builder()
                .bookingId(booking.getId())
                .status(booking.getStatus().name())
                .seatIds(seats)
                .build();
    }

    @Override
    @Transactional
    public void cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId).orElseThrow(() -> new RuntimeException("Booking not found"));
        if (booking.getStatus() != BookingStatus.CONFIRMED) {
            throw new RuntimeException("Only confirmed bookings can be cancelled");
        }
        // release seats
        List<Seat> seats = booking.getSeats().stream().map(BookingSeat::getSeat).collect(Collectors.toList());
        seatReservationService.releaseSeats(seats);
        booking.setStatus(BookingStatus.CANCELLED);
        bookingRepository.save(booking);
        // TODO: refund flow integration
    }
}

package com.example.seatbooking.service;

import com.example.seatbooking.dto.requests.CreateBookingRequest;
import com.example.seatbooking.dto.responses.BookingResponse;

public interface BookingService {
    BookingResponse createBooking(CreateBookingRequest request);
    BookingResponse getBooking(Long bookingId);
    void cancelBooking(Long bookingId);
}

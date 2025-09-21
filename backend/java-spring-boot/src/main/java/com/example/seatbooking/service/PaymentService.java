package com.example.seatbooking.service;

import com.example.seatbooking.domain.Booking;

public interface PaymentService {
    boolean processPayment(Booking booking, String paymentMethod, Long amountCents);
}

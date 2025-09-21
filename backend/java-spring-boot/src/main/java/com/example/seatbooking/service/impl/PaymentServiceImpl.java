package com.example.seatbooking.service.impl;

import com.example.seatbooking.domain.Booking;
import com.example.seatbooking.service.PaymentService;
import org.springframework.stereotype.Service;

@Service
public class PaymentServiceImpl implements PaymentService {
    // NOTE: This is a stub implementation. Integrate real PG here.
    @Override
    public boolean processPayment(Booking booking, String paymentMethod, Long amountCents) {
        // simulate payment success
        return true;
    }
}

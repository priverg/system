package com.example.seatbooking.service;

import com.example.seatbooking.dto.requests.CreateSeatRequest;
import com.example.seatbooking.dto.requests.UpdateSeatRequest;
import com.example.seatbooking.dto.responses.SeatResponse;

import java.util.List;

public interface SeatService {
    SeatResponse createSeat(CreateSeatRequest request);
    SeatResponse getSeat(Long id);
    List<SeatResponse> listSeatsByEvent(Long eventId);
    SeatResponse updateSeat(Long id, UpdateSeatRequest request);
    void deleteSeat(Long id);
}

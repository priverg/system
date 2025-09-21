package com.example.seatbooking.service.impl;

import com.example.seatbooking.domain.Seat;
import com.example.seatbooking.dto.requests.CreateSeatRequest;
import com.example.seatbooking.dto.requests.UpdateSeatRequest;
import com.example.seatbooking.dto.responses.SeatResponse;
import com.example.seatbooking.exception.ResourceNotFoundException;
import com.example.seatbooking.repository.SeatRepository;
import com.example.seatbooking.service.SeatService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SeatServiceImpl implements SeatService {
    private final SeatRepository seatRepository;

    @Override
    public SeatResponse createSeat(CreateSeatRequest request) {
        Seat seat = Seat.builder()
                .eventId(request.getEventId())
                .rowLabel(request.getRowLabel())
                .seatNumber(request.getSeatNumber())
                .status(request.getStatus())
                .build();
        Seat saved = seatRepository.save(seat);
        return toResponse(saved);
    }

    @Override
    public SeatResponse getSeat(Long id) {
        Seat seat = seatRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Seat not found"));
        return toResponse(seat);
    }

    @Override
    public List<SeatResponse> listSeatsByEvent(Long eventId) {
        List<Seat> seats = seatRepository.findByEventId(eventId);
        return seats.stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Override
    public SeatResponse updateSeat(Long id, UpdateSeatRequest request) {
        Seat seat = seatRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Seat not found"));
        if (request.getRowLabel() != null) seat.setRowLabel(request.getRowLabel());
        if (request.getSeatNumber() != null) seat.setSeatNumber(request.getSeatNumber());
        if (request.getStatus() != null) seat.setStatus(request.getStatus());
        Seat updated = seatRepository.save(seat);
        return toResponse(updated);
    }

    @Override
    public void deleteSeat(Long id) {
        if (!seatRepository.existsById(id)) {
            throw new ResourceNotFoundException("Seat not found");
        }
        seatRepository.deleteById(id);
    }

    private SeatResponse toResponse(Seat seat) {
        return SeatResponse.builder()
                .id(seat.getId())
                .eventId(seat.getEventId())
                .rowLabel(seat.getRowLabel())
                .seatNumber(seat.getSeatNumber())
                .status(seat.getStatus())
                .build();
    }
}

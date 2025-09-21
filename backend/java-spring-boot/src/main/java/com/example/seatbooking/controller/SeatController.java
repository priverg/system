package com.example.seatbooking.controller;

import com.example.seatbooking.dto.requests.CreateSeatRequest;
import com.example.seatbooking.dto.requests.UpdateSeatRequest;
import com.example.seatbooking.dto.responses.SeatResponse;
import com.example.seatbooking.service.SeatService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/seats")
@RequiredArgsConstructor
public class SeatController {
    private final SeatService seatService;

    @PostMapping
    public ResponseEntity<SeatResponse> createSeat(@Valid @RequestBody CreateSeatRequest request) {
        SeatResponse created = seatService.createSeat(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/{id}")
    public ResponseEntity<SeatResponse> getSeat(@PathVariable Long id) {
        SeatResponse seat = seatService.getSeat(id);
        return ResponseEntity.ok(seat);
    }

    @GetMapping("/event/{eventId}")
    public ResponseEntity<List<SeatResponse>> listByEvent(@PathVariable Long eventId) {
        List<SeatResponse> seats = seatService.listSeatsByEvent(eventId);
        return ResponseEntity.ok(seats);
    }

    @PutMapping("/{id}")
    public ResponseEntity<SeatResponse> updateSeat(@PathVariable Long id, @Valid @RequestBody UpdateSeatRequest request) {
        SeatResponse updated = seatService.updateSeat(id, request);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSeat(@PathVariable Long id) {
        seatService.deleteSeat(id);
        return ResponseEntity.noContent().build();
    }
}

package com.example.seatbooking.dto.requests;

import com.example.seatbooking.domain.SeatStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateSeatRequest {
    @NotNull
    private Long eventId;

    @NotBlank
    private String rowLabel;

    @NotBlank
    private String seatNumber;

    @NotNull
    private SeatStatus status;
}

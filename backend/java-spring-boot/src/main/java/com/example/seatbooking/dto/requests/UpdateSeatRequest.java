package com.example.seatbooking.dto.requests;

import com.example.seatbooking.domain.SeatStatus;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateSeatRequest {
    private String rowLabel;
    private String seatNumber;
    private SeatStatus status;
}

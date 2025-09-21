package com.example.seatbooking.dto.responses;

import com.example.seatbooking.domain.SeatStatus;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SeatResponse {
    private Long id;
    private Long eventId;
    private String rowLabel;
    private String seatNumber;
    private SeatStatus status;
}

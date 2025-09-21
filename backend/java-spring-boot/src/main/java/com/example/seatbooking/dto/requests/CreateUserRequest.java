package com.example.seatbooking.dto.requests;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateUserRequest {
    @Email
    @NotBlank
    private String email;

    private String name;

    private String phone;

    @NotBlank
    private String password;
}

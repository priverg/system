package com.example.seatbooking.service;

import com.example.seatbooking.dto.requests.CreateUserRequest;
import com.example.seatbooking.dto.requests.UpdateUserRequest;
import com.example.seatbooking.dto.responses.UserResponse;

public interface UserService {
    UserResponse createUser(CreateUserRequest request);
    UserResponse getUser(Long id);
    UserResponse getByEmail(String email);
    UserResponse updateUser(Long id, UpdateUserRequest request);
    void deleteUser(Long id);
}

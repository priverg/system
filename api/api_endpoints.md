# API Endpoints - Seat Booking System

Base path: /api

1) Seats
- POST /api/seats
  - Create a seat
  - Request: CreateSeatRequest (eventId, rowLabel, seatNumber, status)
  - Response: 201 Created with SeatResponse
- GET /api/seats/{id}
  - Get seat by id
  - Response: 200 OK with SeatResponse or 404 Not Found
- GET /api/seats/event/{eventId}
  - List seats for event
  - Response: 200 OK with list of SeatResponse
- PUT /api/seats/{id}
  - Update seat
  - Response: 200 OK with SeatResponse or 404 Not Found
- DELETE /api/seats/{id}
  - Delete seat
  - Response: 204 No Content or 404 Not Found

2) Users
- POST /api/users
  - Create user
  - Request: CreateUserRequest (email required)
  - Response: 201 Created with UserResponse
- GET /api/users/{id}
  - Get user by id
  - Response: 200 OK with UserResponse or 404
- GET /api/users?email={email}
  - Get user by email
  - Response: 200 OK with UserResponse or 400 if email missing
- PUT /api/users/{id}
  - Update user
  - Response: 200 OK with UserResponse
- DELETE /api/users/{id}
  - Delete user
  - Response: 204 No Content

3) Bookings
- POST /api/bookings
  - Create booking (reserve seats, process payment, confirm booking)
  - Request: CreateBookingRequest (userId, eventId, seatIds, totalAmountCents, paymentMethod)
  - Response: 201 Created with BookingResponse
  - Errors: 409 Conflict if seats unavailable, 400 Bad Request on validation
- GET /api/bookings/{id}
  - Get booking details
  - Response: 200 OK with BookingResponse or 404
- DELETE /api/bookings/{id}
  - Cancel booking (only confirmed bookings allowed)
  - Response: 204 No Content or 400/404 on error

Error handling
- 200 OK: successful GET/PUT
- 201 Created: successful POST
- 204 No Content: successful DELETE
- 400 Bad Request: validation errors or incorrect requests
- 404 Not Found: resource not found
- 409 Conflict: seat reservation conflicts
- 500 Internal Server Error: unexpected server errors

Notes
- All endpoints accept/return JSON
- Validation annotations are applied on request DTOs; validation errors return 400 with field messages
- Booking creation is transactional in the service layer to ensure consistency

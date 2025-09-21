Seat Booking - Business Logic Layer (Java / Spring Boot)

This module contains:
- JPA entities for Seat, Booking, User
- Repositories (Spring Data JPA)
- DTOs for CreateBookingRequest and BookingResponse
- BookingService with transactionally consistent create/cancel flows
- SeatReservationService (domain service) that uses pessimistic locking to prevent double-booking
- PaymentService stub for PG integration

Notes:
- The payment implementation is a stub and should be replaced with a real PG integration.
- Additional validation, event publishing (notifications), audit logging, and metrics should be added in production.

package com.example.seatbooking.repository;

import com.example.seatbooking.domain.Seat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import jakarta.persistence.LockModeType;
import java.util.List;
import java.util.Optional;

public interface SeatRepository extends JpaRepository<Seat, Long> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select s from Seat s where s.id in :ids and s.eventId = :eventId")
    List<Seat> findAllByIdForUpdate(@Param("ids") List<Long> ids, @Param("eventId") Long eventId);

    Optional<Seat> findByIdAndEventId(Long id, Long eventId);

    List<Seat> findByEventId(Long eventId);
}

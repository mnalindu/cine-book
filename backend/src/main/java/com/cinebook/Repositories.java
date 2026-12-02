package com.cinebook;

import com.cinebook.Model.*;
import java.time.LocalDateTime;
import java.util.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import jakarta.persistence.LockModeType;

interface CinemaRepo extends JpaRepository<Cinema,Long> {}
interface MovieRepo extends JpaRepository<Movie,Long> {}
interface ShowtimeRepo extends JpaRepository<Showtime,Long> {
    List<Showtime> findByStartsAtAfterOrderByStartsAtAsc(LocalDateTime now);
    List<Showtime> findByCinemaIdAndStartsAtAfterOrderByStartsAtAsc(Long cinemaId,LocalDateTime now);
    @Lock(LockModeType.PESSIMISTIC_WRITE) @Query("select s from Showtime s where s.id=:id") Optional<Showtime> lockById(@Param("id") Long id);
}
interface UserRepo extends JpaRepository<AppUser,Long> {Optional<AppUser> findByEmail(String email); boolean existsByEmail(String email);}
interface TokenRepo extends JpaRepository<AuthToken,Long> {Optional<AuthToken> findByTokenHashAndExpiresAtAfter(String hash,LocalDateTime now); void deleteByTokenHash(String hash);}
interface SavedRepo extends JpaRepository<SavedMovie,SavedKey> {List<SavedMovie> findByUserId(Long userId);}
interface BookingRepo extends JpaRepository<Booking,Long> {List<Booking> findByUserIdOrderByCreatedAtDesc(Long userId);}
interface SeatRepo extends JpaRepository<BookingSeat,Long> {List<BookingSeat> findByShowtimeId(Long showtimeId); List<BookingSeat> findByBookingId(Long bookingId);}

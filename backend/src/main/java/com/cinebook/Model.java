package com.cinebook;

import jakarta.persistence.*;
import java.time.LocalDateTime;

class Model {
    @Entity(name="Cinema") @Table(name="cinemas") static class Cinema {
        @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id;
        String name, address, formats, image;
        int halls;
        protected Cinema() {}
        Cinema(String name,String address,int halls,String formats,String image) {this.name=name;this.address=address;this.halls=halls;this.formats=formats;this.image=image;}
    }
    @Entity(name="Movie") @Table(name="movies") static class Movie {
        @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id;
        String title,image,format,tagline,rating,genres,duration,language;
        @Column(columnDefinition="TEXT") String synopsis;
        protected Movie() {}
        Movie(String title,String image,String format,String tagline,String rating,String genres,String duration,String synopsis) {this.title=title;this.image=image;this.format=format;this.tagline=tagline;this.rating=rating;this.genres=genres;this.duration=duration;this.synopsis=synopsis;this.language="English";}
    }
    @Entity(name="Showtime") @Table(name="showtimes") static class Showtime {
        @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id;
        @ManyToOne(optional=false) Movie movie;
        @ManyToOne(optional=false) Cinema cinema;
        String hall,format;
        LocalDateTime startsAt;
        int price;
        protected Showtime() {}
        Showtime(Movie movie,Cinema cinema,String hall,LocalDateTime startsAt,String format,int price) {this.movie=movie;this.cinema=cinema;this.hall=hall;this.startsAt=startsAt;this.format=format;this.price=price;}
    }
    @Entity(name="AppUser") @Table(name="users") static class AppUser {
        @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id;
        String name,email,passwordHash;
        protected AppUser() {}
        AppUser(String name,String email,String passwordHash) {this.name=name;this.email=email;this.passwordHash=passwordHash;}
    }
    @Entity(name="AuthToken") @Table(name="auth_tokens") static class AuthToken {
        @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id;
        @ManyToOne(optional=false) AppUser user;
        @Column(columnDefinition="char(64)") String tokenHash;
        LocalDateTime expiresAt;
        protected AuthToken() {}
        AuthToken(AppUser user,String tokenHash,LocalDateTime expiresAt) {this.user=user;this.tokenHash=tokenHash;this.expiresAt=expiresAt;}
    }
    @Entity(name="SavedMovie") @Table(name="saved_movies") @IdClass(SavedKey.class) static class SavedMovie {
        @Id Long userId;
        @Id Long movieId;
        protected SavedMovie() {}
        SavedMovie(Long userId,Long movieId) {this.userId=userId;this.movieId=movieId;}
    }
    static class SavedKey implements java.io.Serializable {
        public Long userId,movieId;
        public SavedKey() {}
        public boolean equals(Object o) {return o instanceof SavedKey k && java.util.Objects.equals(userId,k.userId) && java.util.Objects.equals(movieId,k.movieId);}
        public int hashCode() {return java.util.Objects.hash(userId,movieId);}
    }
    @Entity(name="Booking") @Table(name="bookings") static class Booking {
        @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id;
        @ManyToOne(optional=false) AppUser user;
        @ManyToOne(optional=false) Showtime showtime;
        int total;
        String status;
        LocalDateTime createdAt;
        protected Booking() {}
        Booking(AppUser user,Showtime showtime,int total) {this.user=user;this.showtime=showtime;this.total=total;this.status="CONFIRMED";this.createdAt=LocalDateTime.now();}
    }
    @Entity(name="BookingSeat") @Table(name="booking_seats") static class BookingSeat {
        @Id @GeneratedValue(strategy=GenerationType.IDENTITY) Long id;
        @ManyToOne(optional=false) Booking booking;
        @ManyToOne(optional=false) Showtime showtime;
        String seat;
        protected BookingSeat() {}
        BookingSeat(Booking booking,Showtime showtime,String seat) {this.booking=booking;this.showtime=showtime;this.seat=seat;}
    }
}

package com.cinebook;

import com.cinebook.Model.*;
import java.time.*;
import java.util.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
class SeedData implements CommandLineRunner {
    private final CinemaRepo cinemas; private final MovieRepo movies; private final ShowtimeRepo shows;
    SeedData(CinemaRepo cinemas,MovieRepo movies,ShowtimeRepo shows) {this.cinemas=cinemas;this.movies=movies;this.shows=shows;}
    public void run(String... args) {
        if(cinemas.count()==0) cinemas.saveAll(List.of(
            new Cinema("CineBook Kandy","Kandy City Centre, Kandy",4,"IMAX,3D,DOLBY","https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80"),
            new Cinema("CineBook Colombo","One Galle Face, Colombo 01",8,"IMAX,DOLBY,4DX","https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80"),
            new Cinema("CineBook Galle","Galle Fort, Galle",2,"2D,3D","https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=800&q=80")));
        if(movies.count()==0) movies.saveAll(List.of(
            new Movie("Dune: Part Two","https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg","IMAX","The big-screen experience","PG-13","Sci-fi / Adventure","2h 46m","Paul Atreides joins the Fremen on a journey of revenge, facing a choice between love and the fate of the universe."),
            new Movie("Interstellar","https://image.tmdb.org/t/p/w1280/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg","2D","Back on the big screen","PG-13","Sci-fi / Drama","2h 49m","Explorers travel through a wormhole to secure humanity's future."),
            new Movie("The Batman","https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1280&q=80","DOLBY","A night in Gotham","PG-13","Action / Crime","2h 56m","Batman investigates a series of murders and Gotham's hidden corruption."),
            new Movie("Oppenheimer","https://images.unsplash.com/photo-1440407876336-62333a6f010f?w=1280&q=80","IMAX 70MM","The world changes forever","R","Biography / Drama","3h 0m","The story of J. Robert Oppenheimer and the creation of the atomic bomb."),
            new Movie("Spider-Man: Across the Spider-Verse","https://images.unsplash.com/photo-1635805737707-575885ab0820?w=1280&q=80","3D","Dive into the multiverse","PG","Animation / Action","2h 20m","Miles Morales travels across the Multiverse and meets other Spider-People."),
            new Movie("Avatar: The Way of Water","https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=1280&q=80","IMAX 3D","Return to Pandora","PG-13","Sci-fi / Action","3h 12m","Jake Sully and his family face a returning threat on Pandora.")));
        // Add a rolling week of sample screenings. Existing showtimes and bookings remain intact.
        LocalDate last=shows.findAll().stream().map(s->s.startsAt.toLocalDate()).max(Comparator.naturalOrder()).orElse(LocalDate.MIN);
        List<Cinema> venues=cinemas.findAll();List<Movie> films=movies.findAll();
        LocalDate first=LocalDate.now().isAfter(last)?LocalDate.now():last.plusDays(1);
        LocalDate end=LocalDate.now().plusDays(6);
        List<Showtime> batch=new ArrayList<>();
        for(LocalDate date=first;!date.isAfter(end);date=date.plusDays(1)) {
            for(Cinema venue:venues) for(int i=0;i<films.size();i++) {
                Movie film=films.get(i);
                batch.add(new Showtime(film,venue,"Hall "+(i%venue.halls+1),date.atTime(11+(i/venue.halls)*3,0),film.format,1500+(i%3)*350));
            }
        }
        shows.saveAll(batch);
    }
}

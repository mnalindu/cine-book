package com.cinebook;

import com.cinebook.Model.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.*;
import java.util.*;
import java.util.stream.Collectors;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController @RequestMapping("/api")
public class Api {
    private final CinemaRepo cinemas; private final MovieRepo movies; private final ShowtimeRepo shows;
    private final UserRepo users; private final TokenRepo tokens; private final SavedRepo saved;
    private final BookingRepo bookings; private final SeatRepo seats;
    private final BCryptPasswordEncoder passwords=new BCryptPasswordEncoder();
    private final SecureRandom random=new SecureRandom();
    Api(CinemaRepo cinemas,MovieRepo movies,ShowtimeRepo shows,UserRepo users,TokenRepo tokens,SavedRepo saved,BookingRepo bookings,SeatRepo seats) {
        this.cinemas=cinemas;this.movies=movies;this.shows=shows;this.users=users;this.tokens=tokens;this.saved=saved;this.bookings=bookings;this.seats=seats;
    }
    record Credentials(@NotBlank @Email String email,@NotBlank String password) {}
    record Registration(@NotBlank String name,@NotBlank @Email String email,@NotBlank @Size(min=8) String password) {}
    record BookingRequest(@NotNull Long showtimeId,@NotEmpty @Size(max=8) List<@NotBlank String> seats) {}
    private ResponseStatusException bad(String message) {return new ResponseStatusException(HttpStatus.BAD_REQUEST,message);}
    private String hash(String value) {
        try {return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(value.getBytes(StandardCharsets.UTF_8)));}
        catch(Exception e) {throw new IllegalStateException(e);}
    }
    private AppUser current(String header) {
        if(header==null || !header.startsWith("Bearer ")) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Log in required");
        return tokens.findByTokenHashAndExpiresAtAfter(hash(header.substring(7)),LocalDateTime.now())
            .map(t->t.user).orElseThrow(()->new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Session expired"));
    }
    private Map<String,Object> session(AppUser user) {
        byte[] bytes=new byte[32];random.nextBytes(bytes);String token=HexFormat.of().formatHex(bytes);
        tokens.save(new AuthToken(user,hash(token),LocalDateTime.now().plusDays(7)));
        return Map.of("token",token,"user",Map.of("id",user.id,"name",user.name,"email",user.email));
    }
    @PostMapping("/auth/register") @Transactional
    Map<String,Object> register(@Valid @RequestBody Registration data) {
        String email=data.email().trim().toLowerCase(Locale.ROOT);
        if(users.existsByEmail(email)) throw new ResponseStatusException(HttpStatus.CONFLICT,"Email already registered");
        return session(users.save(new AppUser(data.name().trim(),email,passwords.encode(data.password()))));
    }
    @PostMapping("/auth/login") @Transactional
    Map<String,Object> login(@Valid @RequestBody Credentials data) {
        AppUser user=users.findByEmail(data.email().trim().toLowerCase(Locale.ROOT)).orElse(null);
        if(user==null || !passwords.matches(data.password(),user.passwordHash)) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED,"Invalid email or password");
        return session(user);
    }
    @GetMapping("/auth/me") Map<String,Object> me(@RequestHeader(value="Authorization",required=false) String token) {
        AppUser user=current(token);return Map.of("id",user.id,"name",user.name,"email",user.email);
    }
    @PostMapping("/auth/logout") @Transactional void logout(@RequestHeader(value="Authorization",required=false) String token) {
        current(token);tokens.deleteByTokenHash(hash(token.substring(7)));
    }
    @GetMapping("/cinemas") List<Map<String,Object>> cinemas() {return cinemas.findAll().stream().map(this::cinema).toList();}
    @GetMapping("/cinemas/{id}") Map<String,Object> cinema(@PathVariable Long id) {return cinema(cinemas.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Cinema not found")));}
    private Map<String,Object> cinema(Cinema c) {return Map.of("id",c.id,"name",c.name,"address",c.address,"halls",c.halls,"formats",c.formats.split(","),"image",c.image);}
    @GetMapping("/movies") List<Map<String,Object>> movies(@RequestParam(required=false) Long cinemaId) {
        List<Showtime> available=shows.findByCinemaIdAndStartsAtAfterOrderByStartsAtAsc(cinemaId==null?1L:cinemaId,LocalDateTime.now());
        Map<Long,List<Showtime>> byMovie=available.stream().collect(Collectors.groupingBy(s->s.movie.id));
        return movies.findAll().stream().filter(m->byMovie.containsKey(m.id)).map(m->movie(m,byMovie.get(m.id))).toList();
    }
    @GetMapping("/movies/{id}") Map<String,Object> movie(@PathVariable Long id) {
        Movie movie=movies.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Movie not found"));
        return movie(movie,shows.findByStartsAtAfterOrderByStartsAtAsc(LocalDateTime.now()).stream().filter(s->s.movie.id.equals(id)).toList());
    }
    private Map<String,Object> movie(Movie m,List<Showtime> screenings) {
        Map<String,Object> result=new LinkedHashMap<>();
        result.put("id",m.id);result.put("title",m.title);result.put("image",m.image);result.put("format",m.format);
        result.put("tagline",m.tagline);result.put("rating",m.rating);result.put("genres",m.genres);result.put("duration",m.duration);
        result.put("synopsis",m.synopsis);result.put("language",m.language);
        result.put("hall",screenings.isEmpty()?"":screenings.getFirst().hall);
        result.put("price",screenings.isEmpty()?"": "From LKR "+String.format("%,d",screenings.stream().mapToInt(s->s.price).min().orElse(0)));
        result.put("showtimes",screenings.stream().limit(14).map(this::showtime).toList());return result;
    }
    private Map<String,Object> showtime(Showtime s) {return Map.ofEntries(Map.entry("id",s.id),Map.entry("movieId",s.movie.id),Map.entry("cinemaId",s.cinema.id),Map.entry("cinema",s.cinema.name),Map.entry("hall",s.hall),Map.entry("startsAt",s.startsAt.toString()),Map.entry("time",s.startsAt.toLocalTime().toString()),Map.entry("format",s.format),Map.entry("price",s.price),Map.entry("active",true),Map.entry("past",false));}
    @GetMapping("/showtimes/{id}") Map<String,Object> showtime(@PathVariable Long id) {
        Showtime show=shows.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Showtime not found"));
        Map<String,Object> response=new LinkedHashMap<>(showtime(show));
        response.put("movie",movie(show.movie,List.of(show)));
        response.put("unavailableSeats",seats.findByShowtimeId(id).stream().map(s->s.seat).toList());return response;
    }
    @GetMapping("/saved") List<Long> saved(@RequestHeader(value="Authorization",required=false) String token) {return saved.findByUserId(current(token).id).stream().map(s->s.movieId).toList();}
    @PutMapping("/saved/{movieId}") @Transactional void save(@RequestHeader(value="Authorization",required=false) String token,@PathVariable Long movieId) {
        AppUser user=current(token);if(!movies.existsById(movieId)) throw new ResponseStatusException(HttpStatus.NOT_FOUND,"Movie not found");
        saved.save(new SavedMovie(user.id,movieId));
    }
    @DeleteMapping("/saved/{movieId}") @Transactional void unsave(@RequestHeader(value="Authorization",required=false) String token,@PathVariable Long movieId) {saved.deleteById(new SavedKeyValue(current(token).id,movieId).key());}
    private record SavedKeyValue(Long userId,Long movieId) {SavedKey key(){SavedKey k=new SavedKey();k.userId=userId;k.movieId=movieId;return k;}}
    @PostMapping("/bookings") @Transactional
    Map<String,Object> book(@RequestHeader(value="Authorization",required=false) String token,@Valid @RequestBody BookingRequest request) {
        AppUser user=current(token);
        Showtime show=shows.lockById(request.showtimeId()).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Showtime not found"));
        if(!show.startsAt.isAfter(LocalDateTime.now())) throw bad("Showtime has passed");
        List<String> requested=request.seats().stream().map(String::trim).map(String::toUpperCase).toList();
        if(requested.size()!=new HashSet<>(requested).size() || requested.stream().anyMatch(s->!s.matches("[A-G][1-8]"))) throw bad("Invalid seats");
        Set<String> taken=seats.findByShowtimeId(show.id).stream().map(s->s.seat).collect(Collectors.toSet());
        if(requested.stream().anyMatch(taken::contains)) throw new ResponseStatusException(HttpStatus.CONFLICT,"One or more seats are already booked");
        Booking booking=bookings.save(new Booking(user,show,requested.size()*(show.price+100)));
        seats.saveAll(requested.stream().map(s->new BookingSeat(booking,show,s)).toList());
        return booking(booking,requested);
    }
    @GetMapping("/bookings") List<Map<String,Object>> bookings(@RequestHeader(value="Authorization",required=false) String token) {
        return bookings.findByUserIdOrderByCreatedAtDesc(current(token).id).stream().map(b->booking(b,seats.findByBookingId(b.id).stream().map(s->s.seat).toList())).toList();
    }
    private Map<String,Object> booking(Booking b,List<String> selected) {return Map.of("id",b.id,"status",b.status,"total",b.total,"createdAt",b.createdAt.toString(),"seats",selected,"showtime",showtime(b.showtime),"movie",movie(b.showtime.movie,List.of(b.showtime)));}
}

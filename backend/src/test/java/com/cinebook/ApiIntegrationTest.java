package com.cinebook;

import java.util.*;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.*;
import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment=SpringBootTest.WebEnvironment.RANDOM_PORT, properties={
    "spring.datasource.url=jdbc:h2:mem:cinebook;MODE=MySQL;DATABASE_TO_LOWER=TRUE;DB_CLOSE_DELAY=-1",
    "spring.datasource.driver-class-name=org.h2.Driver",
    "spring.datasource.username=sa",
    "spring.datasource.password=",
    "spring.jpa.hibernate.ddl-auto=validate"
})
class ApiIntegrationTest {
    @Autowired TestRestTemplate client;

    @Test void registrationBookingAndSeatConflict() {
        ResponseEntity<Map[]> list=client.getForEntity("/api/movies",Map[].class);
        assertThat(list.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(list.getBody()).isNotEmpty();
        Map movie=list.getBody()[0];
        List<Map> showtimes=(List<Map>)movie.get("showtimes");
        int showtimeId=(Integer)showtimes.get(0).get("id");
        ResponseEntity<Map> registration=client.postForEntity("/api/auth/register",Map.of("name","Test User","email","test@example.com","password","testpass123"),Map.class);
        assertThat(registration.getStatusCode()).isEqualTo(HttpStatus.OK);
        String token=(String)registration.getBody().get("token");
        HttpHeaders headers=new HttpHeaders();headers.setBearerAuth(token);headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Map<String,Object>> request=new HttpEntity<>(Map.of("showtimeId",showtimeId,"seats",List.of("A1","A2")),headers);
        ResponseEntity<Map> booked=client.postForEntity("/api/bookings",request,Map.class);
        assertThat(booked.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(((List<?>)booked.getBody().get("seats")).stream().map(Object::toString).toList()).containsExactly("A1","A2");
        ResponseEntity<Map> conflict=client.postForEntity("/api/bookings",request,Map.class);
        assertThat(conflict.getStatusCode()).isEqualTo(HttpStatus.CONFLICT);
        ResponseEntity<Map[]> history=client.exchange("/api/bookings",HttpMethod.GET,new HttpEntity<>(headers),Map[].class);
        assertThat(history.getBody()).hasSize(1);
        ResponseEntity<Void> saved=client.exchange("/api/saved/"+movie.get("id"),HttpMethod.PUT,new HttpEntity<>(headers),Void.class);
        assertThat(saved.getStatusCode()).isEqualTo(HttpStatus.OK);
        ResponseEntity<Long[]> watchlist=client.exchange("/api/saved",HttpMethod.GET,new HttpEntity<>(headers),Long[].class);
        assertThat(watchlist.getBody()).contains(((Integer)movie.get("id")).longValue());
    }
}

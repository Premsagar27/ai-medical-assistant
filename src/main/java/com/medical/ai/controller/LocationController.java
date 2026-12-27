
package com.medical.ai.controller;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestTemplate;

@RestController
@RequestMapping("/api/location")
public class LocationController {

    private static final Logger log =
            LoggerFactory.getLogger(LocationController.class);

    @GetMapping("/hospitals")
    public ResponseEntity<?> getNearbyHospitals(
            @RequestParam double lat,
            @RequestParam double lon) {

        try {
            log.info("Fetching nearby hospitals for lat={}, lon={}",
                    lat, lon);

            String query = String.format(
                    "[out:json];" +
                            "(nwr(around:10000,%s,%s)[amenity=hospital];" +
                            "nwr(around:10000,%s,%s)[amenity=clinic];);" +
                            "out center;",
                    lat, lon, lat, lon
            );

            String url =
                    "https://lz4.overpass-api.de/api/interpreter";

            RestTemplate restTemplate = new RestTemplate();

            HttpHeaders headers = new HttpHeaders();
            headers.set("User-Agent",
                    "AIMedicalAssistantBackend/1.0");
            headers.setContentType(
                    MediaType.APPLICATION_FORM_URLENCODED
            );

            String body = "data=" +
                    URLEncoder.encode(
                            query,
                            StandardCharsets.UTF_8
                    );

            HttpEntity<String> entity =
                    new HttpEntity<>(body, headers);

            ResponseEntity<String> response =
                    restTemplate.exchange(
                            url,
                            HttpMethod.POST,
                            entity,
                            String.class
                    );

            log.info("Overpass API response status: {}",
                    response.getStatusCode());

            return ResponseEntity.ok(response.getBody());

        } catch (HttpStatusCodeException e) {

            log.error("Overpass API returned status: {}",
                    e.getStatusCode());

            log.error("Overpass API error response: {}",
                    e.getResponseBodyAsString(), e);

            return ResponseEntity
                    .status(HttpStatus.BAD_GATEWAY)
                    .body(Map.of(
                            "error",
                            "Overpass API returned an error",
                            "details",
                            e.getResponseBodyAsString()
                    ));

        } catch (Exception e) {

            log.error("Failed to fetch nearby hospitals", e);

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of(
                            "error",
                            "Failed to fetch nearby hospitals"
                    ));
        }
    }
}

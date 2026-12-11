
package com.medical.ai.controller;

import com.medical.ai.dto.AppointmentRequest;
import com.medical.ai.dto.AppointmentResponse;
import com.medical.ai.service.AppointmentService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;

    // Book an appointment
    @PostMapping("/book")
    public ResponseEntity<AppointmentResponse> bookAppointment(@AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody AppointmentRequest request) {

        AppointmentResponse response = appointmentService.bookAppointment(userDetails.getUsername(), request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // Get all appointments of logged-in user
    @GetMapping("/user")
    public ResponseEntity<List<AppointmentResponse>> getUserAppointments(@AuthenticationPrincipal UserDetails userDetails) {

        List<AppointmentResponse> appointments = appointmentService.getUserAppointments(userDetails.getUsername());
        return ResponseEntity.ok(appointments);
    }

    // Get appointment by ID
    @GetMapping("/{appointmentId}")
    public ResponseEntity<AppointmentResponse> getAppointmentById(@PathVariable Long appointmentId, @AuthenticationPrincipal UserDetails userDetails) {

        AppointmentResponse response = appointmentService.getAppointmentById(
                        appointmentId, userDetails.getUsername());

        return ResponseEntity.ok(response);
    }

    // Update appointment
    @PutMapping("/{appointmentId}")
    public ResponseEntity<AppointmentResponse> updateAppointment(
            @PathVariable Long appointmentId,
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody AppointmentRequest request) {

        AppointmentResponse response =
                appointmentService.updateAppointment(
                        appointmentId, userDetails.getUsername(), request);

        return ResponseEntity.ok(response);
    }

    // Cancel appointment
    @PutMapping("/{appointmentId}/cancel")
    public ResponseEntity<AppointmentResponse> cancelAppointment(
            @PathVariable Long appointmentId,
            @AuthenticationPrincipal UserDetails userDetails) {

        AppointmentResponse response =
                appointmentService.cancelAppointment(
                        appointmentId, userDetails.getUsername());

        return ResponseEntity.ok(response);
    }
}

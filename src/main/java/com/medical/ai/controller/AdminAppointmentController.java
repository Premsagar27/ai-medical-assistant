
package com.medical.ai.controller;

import com.medical.ai.dto.AppointmentResponse;
import com.medical.ai.entity.Appointment;
import com.medical.ai.repository.AppointmentRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/appointments")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminAppointmentController {

    private final AppointmentRepository appointmentRepository;

    @GetMapping
    public List<AppointmentResponse> getAllAppointments() {

        return appointmentRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    private AppointmentResponse convertToResponse(Appointment appointment) {

        return new AppointmentResponse(
                appointment.getId(),
                appointment.getUser().getId(),
                appointment.getDoctorName(),
                appointment.getSpecialization(),
                appointment.getAppointmentDateTime(),
                appointment.getReason(),
                appointment.getStatus().toString(),
                appointment.getCreatedAt()
        );
    }
}


package com.medical.ai.service;

import com.medical.ai.dto.AppointmentRequest;
import com.medical.ai.dto.AppointmentResponse;
import com.medical.ai.entity.Appointment;
import com.medical.ai.entity.User;
import com.medical.ai.repository.AppointmentRepository;
import com.medical.ai.repository.UserRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;

    public AppointmentService(AppointmentRepository appointmentRepository, UserRepository userRepository) {
        this.appointmentRepository = appointmentRepository;
        this.userRepository = userRepository;
    }

    // Find authenticated user using email
    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // Verify appointment ownership
    private Appointment getAppointmentForUser(Long appointmentId, User user) {

        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() ->
                        new RuntimeException("Appointment not found"));

        if (!appointment.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You are not authorized to access this appointment");
        }

        return appointment;
    }

    // Book appointment
    public AppointmentResponse bookAppointment(String email, AppointmentRequest request) {

        User user = getUserByEmail(email);

        Appointment appointment = new Appointment();

        appointment.setUser(user);
        appointment.setDoctorName(request.getDoctorName());
        appointment.setSpecialization(request.getSpecialization());
        appointment.setAppointmentDateTime(request.getAppointmentDateTime());
        appointment.setReason(request.getReason());

        Appointment savedAppointment = appointmentRepository.save(appointment);

        return convertToResponse(savedAppointment);
    }

    // Get all appointments of authenticated user
    public List<AppointmentResponse> getUserAppointments(String email) {

        User user = getUserByEmail(email);

        List<Appointment> appointments = appointmentRepository.findByUser(user);

        return appointments.stream()
                .map(this::convertToResponse)
                .toList();
    }

    // Get appointment by ID
    public AppointmentResponse getAppointmentById(Long appointmentId, String email) {

        User user = getUserByEmail(email);

        Appointment appointment = getAppointmentForUser(appointmentId, user);

        return convertToResponse(appointment);
    }

    // Update appointment
    public AppointmentResponse updateAppointment(Long appointmentId, String email, AppointmentRequest request) {

        User user = getUserByEmail(email);

        Appointment appointment = getAppointmentForUser(appointmentId, user);

        appointment.setDoctorName(request.getDoctorName());
        appointment.setSpecialization(request.getSpecialization());
        appointment.setAppointmentDateTime(request.getAppointmentDateTime());
        appointment.setReason(request.getReason());

        Appointment updatedAppointment = appointmentRepository.save(appointment);
        return convertToResponse(updatedAppointment);
    }

    // Cancel appointment
    public AppointmentResponse cancelAppointment(
            Long appointmentId, String email) {

        User user = getUserByEmail(email);

        Appointment appointment = getAppointmentForUser(appointmentId, user);

        appointment.setStatus("CANCELLED");

        Appointment cancelledAppointment = appointmentRepository.save(appointment);

        return convertToResponse(cancelledAppointment);
    }

    // Convert entity into response DTO
    private AppointmentResponse convertToResponse(Appointment appointment) {
        return new AppointmentResponse(appointment.getId(),
                appointment.getUser().getId(),
                appointment.getDoctorName(),
                appointment.getSpecialization(),
                appointment.getAppointmentDateTime(),
                appointment.getReason(),
                appointment.getStatus(),
                appointment.getCreatedAt()
        );
    }
}

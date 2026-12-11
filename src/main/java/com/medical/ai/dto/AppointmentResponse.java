package com.medical.ai.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
public class AppointmentResponse {

    private Long id;
    private Long userId;
    private String doctorName;
    private String specialization;
    private LocalDateTime appointmentDateTime;
    private String reason;
    private String status;
    private LocalDateTime createdAt;
}
package com.medical.ai.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
public class MedicineInformationResponse {

    private Long id;
    private Long userId;
    private String medicineName;
    private String aiInformation;
    private LocalDateTime createdAt;
}
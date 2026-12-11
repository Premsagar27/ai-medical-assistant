package com.medical.ai.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class AdminDashboardResponse {

    private long totalUsers;

    private long totalAppointments;

    private long totalChatMessages;

    private long totalSymptomAnalyses;

    private long totalMedicineQueries;

    private long totalMedicalDocuments;
}

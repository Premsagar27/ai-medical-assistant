
package com.medical.ai.service;

import com.medical.ai.dto.AdminDashboardResponse;
import com.medical.ai.repository.UserRepository;
import com.medical.ai.repository.AppointmentRepository;
import com.medical.ai.repository.ChatHistoryRepository;
import com.medical.ai.repository.SymptomAnalysisRepository;
import com.medical.ai.repository.MedicineInformationRepository;
import com.medical.ai.repository.MedicalDocumentAnalysisRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminDashboardService {

    private final UserRepository userRepository;
    private final AppointmentRepository appointmentRepository;
    private final ChatHistoryRepository chatHistoryRepository;
    private final SymptomAnalysisRepository symptomAnalysisRepository;
    private final MedicineInformationRepository medicineInformationRepository;
    private final MedicalDocumentAnalysisRepository medicalDocumentAnalysisRepository;

    public AdminDashboardResponse getDashboardSummary() {

        return new AdminDashboardResponse(
                userRepository.count(),
                appointmentRepository.count(),
                chatHistoryRepository.count(),
                symptomAnalysisRepository.count(),
                medicineInformationRepository.count(),
                medicalDocumentAnalysisRepository.count()
        );
    }
}

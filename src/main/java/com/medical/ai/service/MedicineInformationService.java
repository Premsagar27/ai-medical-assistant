
package com.medical.ai.service;

import com.medical.ai.ai.GroqService;
import com.medical.ai.dto.MedicineInformationRequest;
import com.medical.ai.dto.MedicineInformationResponse;
import com.medical.ai.entity.MedicineInformation;
import com.medical.ai.entity.User;
import com.medical.ai.repository.MedicineInformationRepository;
import com.medical.ai.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class MedicineInformationService {

    private final GroqService groqService;
    private final MedicineInformationRepository medicineInformationRepository;
    private final UserRepository userRepository;

    public MedicineInformationResponse getMedicineInformation(
            String email, MedicineInformationRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        try {
            String prompt = """
                    You are a medical information assistant.

                    Provide general educational information about the requested medicine.

                    Include:
                    1. Common uses.
                    2. How it generally works.
                    3. Common side effects.
                    4. Important precautions and warnings.
                    5. When someone should consult a doctor or pharmacist.

                    Important rules:
                    - Do not prescribe medication.
                    - Do not recommend personalized dosages.
                    - Do not assume the medicine is suitable for the user.
                    - Mention that medicine information should be verified
                      with a qualified healthcare professional.
                    - If the medicine name is ambiguous, ask for clarification.

                    Medicine name:
                    """ + request.getMedicineName();

            String aiInformation = groqService.generateResponse(prompt);

            MedicineInformation medicineInformation =
                    MedicineInformation.builder()
                            .user(user)
                            .medicineName(request.getMedicineName())
                            .aiInformation(aiInformation)
                            .build();

            MedicineInformation savedInformation =
                    medicineInformationRepository.save(medicineInformation);

            return new MedicineInformationResponse(
                    savedInformation.getId(),
                    user.getId(),
                    savedInformation.getMedicineName(),
                    savedInformation.getAiInformation(),
                    savedInformation.getCreatedAt()
            );

        } catch (Exception e) {
            throw new RuntimeException(
                    "Failed to retrieve medicine information: "
                            + e.getMessage(), e);
        }
    }
}

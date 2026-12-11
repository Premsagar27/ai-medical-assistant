
package com.medical.ai.service;

import com.medical.ai.ai.GroqService;
import com.medical.ai.dto.SymptomAnalysisRequest;
import com.medical.ai.dto.SymptomAnalysisResponse;
import com.medical.ai.entity.SymptomAnalysis;
import com.medical.ai.entity.User;
import com.medical.ai.repository.SymptomAnalysisRepository;
import com.medical.ai.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SymptomAnalysisService {

    private final GroqService groqService;
    private final SymptomAnalysisRepository symptomAnalysisRepository;
    private final UserRepository userRepository;

    // Find authenticated user using email
    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public SymptomAnalysisResponse analyzeSymptoms(String email, SymptomAnalysisRequest request) {
        User user = getUserByEmail(email);

        try {
            String prompt = """
                    You are a medical information assistant.
                    Analyze the symptoms provided by the user.

                    Follow these rules:
                    1. Provide possible explanations, not a confirmed diagnosis.
                    2. Explain common causes in simple language.
                    3. Suggest appropriate next steps.
                    4. Mention warning signs that require urgent medical attention.
                    5. Recommend consulting a qualified healthcare professional.
                    6. Never prescribe medication or dosage.
                    7. If symptoms suggest an emergency, advise contacting local emergency services immediately.

                    User symptoms:
                    """ + request.getSymptoms();

            String aiAnalysis = groqService.generateResponse(prompt);

            SymptomAnalysis analysis = SymptomAnalysis.builder()
                    .user(user)
                    .symptoms(request.getSymptoms())
                    .aiAnalysis(aiAnalysis)
                    .build();

            SymptomAnalysis savedAnalysis = symptomAnalysisRepository.save(analysis);

            return new SymptomAnalysisResponse(
                    savedAnalysis.getId(),
                    user.getId(),
                    savedAnalysis.getSymptoms(),
                    savedAnalysis.getAiAnalysis(),
                    savedAnalysis.getCreatedAt()
            );

        } catch (Exception e) {
            throw new RuntimeException(
                    "Failed to analyze symptoms: " + e.getMessage(), e
            );
        }
    }
}
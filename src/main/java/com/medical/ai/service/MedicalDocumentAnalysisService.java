
package com.medical.ai.service;

import com.medical.ai.ai.GroqService;
import com.medical.ai.dto.MedicalDocumentAnalysisResponse;
import com.medical.ai.entity.MedicalDocumentAnalysis;
import com.medical.ai.entity.User;
import com.medical.ai.repository.MedicalDocumentAnalysisRepository;
import com.medical.ai.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MedicalDocumentAnalysisService {

    private final OCRService ocrService;
    private final GroqService groqService;
    private final MedicalDocumentAnalysisRepository documentRepository;
    private final UserRepository userRepository;

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }


    public MedicalDocumentAnalysisResponse analyzeDocument(
            String email,
            String documentType,
            MultipartFile file
    ) throws Exception {

        User user = getUserByEmail(email);

        // 1. Extract text using existing OCR service
        String extractedText = ocrService.extractText(file);

        if (extractedText == null || extractedText.isBlank()) {
            throw new RuntimeException(
                    "No readable text found in the uploaded image"
            );
        }

        // 2. Analyze the original image using Groq Vision AI
        String aiAnalysis = groqService.analyzeMedicalDocumentImage(file);

        // 3. Save document details
        MedicalDocumentAnalysis document =
                MedicalDocumentAnalysis.builder()
                        .user(user)
                        .fileName(file.getOriginalFilename())
                        .documentType(documentType)
                        .extractedText(extractedText)
                        .aiAnalysis(aiAnalysis)
                        .build();

        MedicalDocumentAnalysis savedDocument =
                documentRepository.save(document);

        // 4. Return response
        return new MedicalDocumentAnalysisResponse(
                savedDocument.getId(),
                user.getId(),
                savedDocument.getFileName(),
                savedDocument.getDocumentType(),
                savedDocument.getExtractedText(),
                savedDocument.getAiAnalysis(),
                savedDocument.getCreatedAt()
        );
    }


    public List<MedicalDocumentAnalysisResponse> getUserDocuments(String email) {

        User user = getUserByEmail(email);

        return documentRepository.findByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(document -> new MedicalDocumentAnalysisResponse(
                        document.getId(),
                        user.getId(),
                        document.getFileName(),
                        document.getDocumentType(),
                        document.getExtractedText(),
                        document.getAiAnalysis(),
                        document.getCreatedAt()
                ))
                .toList();
    }

    public MedicalDocumentAnalysisResponse getDocumentById(Long documentId, String email) {

        User user = getUserByEmail(email);

        MedicalDocumentAnalysis document = documentRepository.findByIdAndUser(documentId, user)
                        .orElseThrow(() ->
                                new RuntimeException("Medical document not found"));

        return new MedicalDocumentAnalysisResponse(
                document.getId(),
                user.getId(),
                document.getFileName(),
                document.getDocumentType(),
                document.getExtractedText(),
                document.getAiAnalysis(),
                document.getCreatedAt()
        );
    }

    public void deleteDocument(Long documentId, String email) {

        User user = getUserByEmail(email);

        MedicalDocumentAnalysis document = documentRepository.findByIdAndUser(documentId, user)
                        .orElseThrow(() -> new RuntimeException("Medical document not found"));

        documentRepository.delete(document);
    }
}
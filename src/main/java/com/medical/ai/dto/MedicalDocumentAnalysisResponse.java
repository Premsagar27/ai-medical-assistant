package com.medical.ai.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
public class MedicalDocumentAnalysisResponse {

    private Long id;
    private Long userId;
    private String fileName;
    private String documentType;
    private String extractedText;
    private String aiAnalysis;
    private LocalDateTime createdAt;
}
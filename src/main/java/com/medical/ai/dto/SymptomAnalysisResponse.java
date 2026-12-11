package com.medical.ai.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
public class SymptomAnalysisResponse {

    private Long id;
    private Long userId;
    private String symptoms;
    private String aiAnalysis;
    private LocalDateTime createdAt;
}
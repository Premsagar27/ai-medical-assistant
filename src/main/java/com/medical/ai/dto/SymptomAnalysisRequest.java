package com.medical.ai.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SymptomAnalysisRequest {

    private Long userId;

    @NotBlank(message = "Symptoms cannot be empty")
    private String symptoms;
}
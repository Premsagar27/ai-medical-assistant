package com.medical.ai.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;
import org.springframework.web.multipart.MultipartFile;

@Getter
@Setter
public class MedicalDocumentAnalysisRequest {

    @NotBlank(message = "Document type is required")
    private String documentType;

    private MultipartFile file;
}
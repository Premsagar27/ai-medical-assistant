package com.medical.ai.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ChatRequest {

    private Long userId;

    @NotBlank(message = "Message cannot be empty")
    private String message;
}

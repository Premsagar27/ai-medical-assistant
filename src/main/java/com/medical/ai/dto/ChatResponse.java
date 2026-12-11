
package com.medical.ai.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor
public class ChatResponse {

    private Long id;

    private Long userId;

    private String userMessage;

    private String aiResponse;

    private LocalDateTime createdAt;
}

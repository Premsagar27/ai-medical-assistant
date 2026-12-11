
package com.medical.ai.service;

import com.medical.ai.ai.GroqService;
import com.medical.ai.dto.ChatRequest;
import com.medical.ai.dto.ChatResponse;
import com.medical.ai.entity.ChatMessage;
import com.medical.ai.entity.User;
import com.medical.ai.repository.ChatHistoryRepository;
import com.medical.ai.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ChatService {

    private final GroqService groqService;
    private final ChatHistoryRepository chatHistoryRepository;
    private final UserRepository userRepository;

    // Find authenticated user using email
    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }

    // Send a message to AI and save conversation
    public ChatResponse sendMessage(String email, ChatRequest request) {

        User user = getUserByEmail(email);

        try {

            // Generate AI response using Groq
            String aiResponse = groqService.generateResponse(request.getMessage());

            // Create chat message entity
            ChatMessage chatMessage = ChatMessage.builder()
                    .user(user)
                    .userMessage(request.getMessage())
                    .aiResponse(aiResponse)
                    .build();

            // Save conversation
            ChatMessage savedMessage = chatHistoryRepository.save(chatMessage);

            // Return response DTO
            return new ChatResponse(
                    savedMessage.getId(),
                    user.getId(),
                    savedMessage.getUserMessage(),
                    savedMessage.getAiResponse(),
                    savedMessage.getCreatedAt()
            );

        } catch (Exception e) {
            throw new RuntimeException(
                    "Failed to generate AI response: " + e.getMessage(), e);
        }
    }

    // Get chat history of authenticated user
    public List<ChatResponse> getChatHistory(String email) {

        User user = getUserByEmail(email);

        return chatHistoryRepository
                .findByUserOrderByCreatedAtAsc(user)
                .stream()
                .map(message -> new ChatResponse(
                        message.getId(),
                        user.getId(),
                        message.getUserMessage(),
                        message.getAiResponse(),
                        message.getCreatedAt()
                ))
                .toList();
    }
}

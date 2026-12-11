
package com.medical.ai.controller;

import com.medical.ai.dto.ChatRequest;
import com.medical.ai.dto.ChatResponse;
import com.medical.ai.service.ChatService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;

    // Send message to AI
    @PostMapping("/message")
    public ResponseEntity<ChatResponse> sendMessage(@AuthenticationPrincipal UserDetails userDetails, @RequestBody ChatRequest request) {

        ChatResponse response = chatService.sendMessage(userDetails.getUsername(), request);

        return ResponseEntity.ok(response);
    }

    // Get chat history of logged-in user
    @GetMapping("/history")
    public ResponseEntity<List<ChatResponse>> getChatHistory(
            @AuthenticationPrincipal UserDetails userDetails) {

        List<ChatResponse> history =
                chatService.getChatHistory(userDetails.getUsername());

        return ResponseEntity.ok(history);
    }
}

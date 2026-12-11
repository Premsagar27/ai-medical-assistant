
package com.medical.ai.controller;

import com.medical.ai.dto.SymptomAnalysisRequest;
import com.medical.ai.dto.SymptomAnalysisResponse;
import com.medical.ai.service.SymptomAnalysisService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/symptoms")
@RequiredArgsConstructor
public class SymptomAnalysisController {

    private final SymptomAnalysisService symptomAnalysisService;

    // Analyze symptoms of authenticated user
    @PostMapping("/analyze")
    public ResponseEntity<SymptomAnalysisResponse> analyzeSymptoms(@AuthenticationPrincipal UserDetails userDetails,
            @RequestBody SymptomAnalysisRequest request) {

        SymptomAnalysisResponse response =
                symptomAnalysisService.analyzeSymptoms(
                        userDetails.getUsername(), request);

        return ResponseEntity.ok(response);
    }
}
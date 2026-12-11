
package com.medical.ai.controller;

import com.medical.ai.service.MedicalReportService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class MedicalReportController {

    private final MedicalReportService medicalReportService;

    @GetMapping("/symptoms/{analysisId}")
    public ResponseEntity<byte[]> downloadSymptomReport(@AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long analysisId) throws Exception {

        byte[] pdf = medicalReportService.generateSymptomReport(
                userDetails.getUsername(), analysisId);

        return ResponseEntity.ok()
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=medical-report.pdf"
                )
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }
}

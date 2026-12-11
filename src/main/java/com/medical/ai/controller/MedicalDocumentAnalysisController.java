
package com.medical.ai.controller;

import com.medical.ai.dto.MedicalDocumentAnalysisResponse;
import com.medical.ai.service.MedicalDocumentAnalysisService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/documents")
@RequiredArgsConstructor
public class MedicalDocumentAnalysisController {

    private final MedicalDocumentAnalysisService documentService;

    @PostMapping(value = "/upload", consumes = "multipart/form-data")
    public ResponseEntity<MedicalDocumentAnalysisResponse> uploadDocument(@AuthenticationPrincipal UserDetails userDetails,
            @RequestParam String documentType,
            @RequestParam MultipartFile file) throws Exception {

        MedicalDocumentAnalysisResponse response = documentService.analyzeDocument(userDetails.getUsername(), documentType, file);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/user")
    public ResponseEntity<List<MedicalDocumentAnalysisResponse>> getUserDocuments(
            @AuthenticationPrincipal UserDetails userDetails) {

        List<MedicalDocumentAnalysisResponse> documents = documentService.getUserDocuments(userDetails.getUsername());

        return ResponseEntity.ok(documents);
    }

    @GetMapping("/{documentId}")
    public ResponseEntity<MedicalDocumentAnalysisResponse> getDocumentById(
            @PathVariable Long documentId,
            @AuthenticationPrincipal UserDetails userDetails) {

        MedicalDocumentAnalysisResponse response = documentService.getDocumentById(documentId, userDetails.getUsername());

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{documentId}")
    public ResponseEntity<String> deleteDocument(@PathVariable Long documentId, @AuthenticationPrincipal UserDetails userDetails) {
        documentService.deleteDocument(documentId, userDetails.getUsername());
        return ResponseEntity.ok("Medical document deleted successfully");
    }
}

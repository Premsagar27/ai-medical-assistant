
package com.medical.ai.controller;

import com.medical.ai.service.ImageAnalysisService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/image")
@RequiredArgsConstructor
public class ImageController {

    private final ImageAnalysisService imageAnalysisService;

    @PostMapping(value = "/analyze", consumes = "multipart/form-data")
    public ResponseEntity<Map<String, Object>> analyzeImage(@RequestParam("file") MultipartFile file,
            @RequestParam(value = "type", defaultValue = "OTHER") String imageType,
            Authentication authentication
    ) {

        try {
            if (file.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of(
                                "success", false,
                                "message", "Please upload an image file"
                        ));
            }

            String contentType = file.getContentType();

            if (contentType == null ||
                    !contentType.startsWith("image/")) {
                return ResponseEntity.badRequest()
                        .body(Map.of(
                                "success", false,
                                "message", "Only image files are allowed"
                        ));
            }

            String result = imageAnalysisService.analyzeImage(
                    authentication.getName(),
                    file,
                    imageType
            );

            return ResponseEntity.ok(
                    Map.of(
                            "success", true,
                            "message", "Image analyzed successfully",
                            "data", result
                    )
            );

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of(
                            "success", false,
                            "message", e.getMessage()
                    ));

        } catch (Exception e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of(
                            "success", false,
                            "message", "Failed to analyze image"
                    ));
        }
    }
}

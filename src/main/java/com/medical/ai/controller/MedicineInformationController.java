
package com.medical.ai.controller;

import com.medical.ai.dto.MedicineInformationRequest;
import com.medical.ai.dto.MedicineInformationResponse;
import com.medical.ai.service.MedicineInformationService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/medicines")
@RequiredArgsConstructor
public class MedicineInformationController {

    private final MedicineInformationService medicineInformationService;

    @PostMapping("/information")
    public ResponseEntity<MedicineInformationResponse> getMedicineInformation(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody MedicineInformationRequest request) {

        MedicineInformationResponse response = medicineInformationService.getMedicineInformation(
                        userDetails.getUsername(), request);

        return ResponseEntity.ok(response);
    }
}

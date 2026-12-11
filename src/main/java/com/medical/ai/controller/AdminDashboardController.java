
package com.medical.ai.controller;

import com.medical.ai.dto.AdminDashboardResponse;
import com.medical.ai.service.AdminDashboardService;

import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminDashboardController {

    private final AdminDashboardService adminDashboardService;

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/dashboard/summary")
    public AdminDashboardResponse getDashboardSummary() {
        return adminDashboardService.getDashboardSummary();
    }
}
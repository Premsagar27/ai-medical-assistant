
package com.medical.ai.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class MedicineInformationRequest {

    @NotBlank(message = "Medicine name cannot be empty")
    private String medicineName;
}

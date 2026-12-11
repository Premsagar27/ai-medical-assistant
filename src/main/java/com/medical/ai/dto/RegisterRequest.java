package com.medical.ai.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;
import lombok.Getter;

@Data
public class RegisterRequest {
    @NotBlank(message = "Name is required")
    String fullName;

    @NotBlank(message = "email is required")
    @Email(message = "enter valid email")
    String email;

    @NotBlank(message = "password is required")
    @Size(min=8, message = "Password must contain at least 8 characters")
    String password;

}
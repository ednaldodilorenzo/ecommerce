package br.com.d2s.service.customer.dto;

import jakarta.validation.constraints.NotBlank;

public record SignupStartDto(
        @NotBlank(message = "Email must be provided")
        String email
) {
}

package br.com.d2s.service.catalog.dto;

import br.com.d2s.service.catalog.model.ProductStatus;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

public class ProductDto {

    public record PostProductDto(
            UUID id,
            @NotBlank
            String name,
            @NotBlank
            String description,
            @NotNull
            @Min(0)
            BigDecimal price,
            List<UUID> categoryIds) {

            public PostProductDto {
                    categoryIds = new ArrayList<>();
            }
    }

        public record ProductRespDto(UUID id, String name, String description, BigDecimal price) {}

        public record FilterDto(String name, List<UUID> categoryIds) {}
}

package br.com.d2s.ecommerce.commons.web;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Builder;

import java.time.Instant;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record ApiResponse<T>(
        boolean success,
        String message,
        T data,
        PagedMetadata pagedMetadata,
        Instant timestamp
) {
    @Builder
    public record PagedMetadata(int size, int number, long totalElements, int totalPages) {}

    public static <T> ApiResponse<T> ok(T data, String message) {
        return new ApiResponse<>(true, message, data, null, Instant.now());
    }

    public static <T> ApiResponse<List<T>> ok(PagedMetadata pagedMetadata, List<T> data, String message) {
        return new ApiResponse<>(true, message, data, pagedMetadata, Instant.now());
    }

    public static <T> ApiResponse<T> ok(T data) {
        return ok(data, "Request processed successfully");
    }

    public static <T> ApiResponse<T> error(String message) {
        return new ApiResponse<>(false, message, null, null, Instant.now());
    }
}

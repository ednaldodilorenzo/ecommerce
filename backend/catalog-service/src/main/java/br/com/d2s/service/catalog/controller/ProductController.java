package br.com.d2s.service.catalog.controller;

import br.com.d2s.ecommerce.commons.web.ApiResponse;
import br.com.d2s.service.catalog.dto.ProductDto;
import br.com.d2s.service.catalog.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/{version}/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @GetMapping(value = "/search", version = "v1")
    public ApiResponse<List<ProductDto.ProductRespDto>> get(@PageableDefault Pageable pageable, @ModelAttribute ProductDto.FilterDto filterDto) {
        var response = productService.searchProducts(pageable, filterDto);
        var result = ApiResponse
                .PagedMetadata.builder()
                .size(response.getSize())
                .number(response.getNumber())
                .totalPages(response.getTotalPages())
                .build();
        return ApiResponse.ok(result, response.getContent(), "");
    }

    @GetMapping(value = "/{id}", version = "v1")
    public ApiResponse<ProductDto.ProductRespDto> getById(@PathVariable("id") UUID id) {
        return ApiResponse.ok(productService.findById(UUID.fromString(id.toString())));
    }
}

package br.com.d2s.service.catalog.controller;

import br.com.d2s.ecommerce.commons.web.ApiResponse;
import br.com.d2s.service.catalog.dto.ProductDto;
import br.com.d2s.service.catalog.service.ProductService;
import jakarta.validation.Valid;
import jakarta.ws.rs.PathParam;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/{version}/product")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @GetMapping(value = "/search", version = "v1")
    public ApiResponse<Page<ProductDto.ProductRespDto>> get(@PageableDefault Pageable pageable, @ModelAttribute ProductDto.FilterDto filterDto) {
        return ApiResponse.ok(productService.searchProducts(pageable, filterDto), "Products retrieved " + "successfully");
    }

    @GetMapping(value = "/{id}", version = "v1")
    public ProductDto.ProductRespDto getById(@PathParam("id") UUID id) {
        return null;
    }

    @PostMapping(version = "v1")
    @PreAuthorize("hasRole('ADMIN')")
    public void post(@Valid @RequestBody ProductDto.PostProductDto dto) {

    }
}

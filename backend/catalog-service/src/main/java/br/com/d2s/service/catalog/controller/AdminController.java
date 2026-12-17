package br.com.d2s.service.catalog.controller;

import br.com.d2s.service.catalog.dto.ProductDto;
import br.com.d2s.service.catalog.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/{version}/admin")
@RequiredArgsConstructor
public class AdminController {

    private final ProductService productService;

    @PostMapping(value = "/products", version = "v1")
    @PreAuthorize("hasRole('CATALOG_MANAGER')")
    public void post(@Valid @RequestBody ProductDto.PostProductDto dto) {
        productService.save(dto);
    }
}

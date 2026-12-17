package br.com.d2s.service.catalog.service;

import br.com.d2s.service.catalog.dto.ProductDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;


public interface ProductService {

    Page<ProductDto.ProductRespDto> searchProducts(Pageable pageable, ProductDto.FilterDto filterDto);

    ProductDto.ProductRespDto findById(UUID id);

    void save(ProductDto.PostProductDto dto);
}

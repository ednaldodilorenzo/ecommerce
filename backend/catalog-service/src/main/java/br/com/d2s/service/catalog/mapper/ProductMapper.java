package br.com.d2s.service.catalog.mapper;

import br.com.d2s.service.catalog.dto.ProductDto;
import br.com.d2s.service.catalog.model.Product;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface ProductMapper {
    Product toEntity(ProductDto.PostProductDto productDto);
    ProductDto.ProductRespDto toDto(Product product);
}

package br.com.d2s.service.catalog.service;

import br.com.d2s.ecommerce.commons.exception.APIException;
import br.com.d2s.ecommerce.commons.exception.APIExceptionType;
import br.com.d2s.service.catalog.dao.ProductDao;
import br.com.d2s.service.catalog.dto.ProductDto;
import br.com.d2s.service.catalog.mapper.ProductMapper;
import br.com.d2s.service.catalog.model.ProductSpecification;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;


import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductDao productDao;
    private final ProductMapper productMapper;

    @Override
    public Page<ProductDto.ProductRespDto> searchProducts(Pageable pageable, ProductDto.FilterDto filterDto) {
        return productDao.findAll(ProductSpecification.from(filterDto), pageable).map(productMapper::toDto);
    }

    @Override
    public ProductDto.ProductRespDto findById(UUID id) {
        return productMapper.toDto(productDao.findById(id).orElseThrow(
                () -> new APIException(APIExceptionType.NOT_FOUND, "")
        ));
    }
}

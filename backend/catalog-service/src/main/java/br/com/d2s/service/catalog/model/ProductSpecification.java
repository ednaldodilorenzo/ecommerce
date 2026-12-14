package br.com.d2s.service.catalog.model;

import br.com.d2s.service.catalog.dto.ProductDto;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.List;

public class ProductSpecification {
    public static Specification<Product> from(ProductDto.FilterDto filterDto) {
        return (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (filterDto.name() != null) {
                predicates.add(criteriaBuilder.like(root.get("name").as(String.class), filterDto.name()));
            }

            if (filterDto.categoryIds() != null && !filterDto.categoryIds().isEmpty()) {
                predicates.add(root.get("categoryIds").in(filterDto.categoryIds()));
            }

            return criteriaBuilder.and(predicates.toArray(Predicate[]::new));
        };
    }
}

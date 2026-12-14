package br.com.d2s.service.catalog.dao;

import br.com.d2s.service.catalog.model.Product;
import org.jspecify.annotations.NonNull;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface ProductDao extends JpaRepository<Product, UUID>, JpaSpecificationExecutor<Product> {
    Page<Product> findAll(@NonNull Specification<Product> from, @NonNull Pageable pageable);
}

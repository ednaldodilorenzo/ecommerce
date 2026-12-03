package br.com.d2s.service.customer.dao;

import br.com.d2s.service.customer.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface CustomerDao extends JpaRepository<User, UUID> {
    @Query("""
        select count(u) > 0
        from User u
        where (u.email = :email or u.cpf = :cpf)
          and u.id <> :id
    """)
    boolean existsByEmailOrCpfAndIdNot(
            @Param("email") String email,
            @Param("cpf") String cpf,
            @Param("id") UUID id);

}

package br.com.d2s.service.customer.dto;

public class CustomerDto {

    public record Response(
            String name,
            String email,
            String cpf) {
    }
}

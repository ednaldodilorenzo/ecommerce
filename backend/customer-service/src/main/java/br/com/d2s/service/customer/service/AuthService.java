package br.com.d2s.service.customer.service;

import br.com.d2s.service.customer.dto.SignupStartDto;

public interface AuthService {
    void initSignup(SignupStartDto dto);
}

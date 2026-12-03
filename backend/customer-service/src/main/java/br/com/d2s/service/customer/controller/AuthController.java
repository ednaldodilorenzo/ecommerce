package br.com.d2s.service.customer.controller;

import br.com.d2s.service.customer.dto.PostUserDto;
import br.com.d2s.service.customer.dto.SignupStartDto;
import br.com.d2s.service.customer.service.AuthService;
import br.com.d2s.service.customer.service.CustomerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.Objects;
import java.util.UUID;

@RestController
@RequestMapping("/{version}/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService authService;
    private final CustomerService customerService;

    @PostMapping(path = "/start-signup", version = "v1")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void startSignup(@RequestBody @Valid SignupStartDto dto) {
        authService.initSignup(dto);
    }
}

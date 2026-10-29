package br.com.d2s.service.customer.controller;

import br.com.d2s.service.customer.dto.PostUserDto;
import br.com.d2s.service.customer.dto.SignupStartDto;
import br.com.d2s.service.customer.service.AuthService;
import br.com.d2s.service.customer.service.CustomerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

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

    @PostMapping(path = "/register", version = "v1")
    @ResponseStatus(HttpStatus.CREATED)
    public void register(@RequestBody @Valid PostUserDto dto) {
        customerService.save(dto);
    }
}

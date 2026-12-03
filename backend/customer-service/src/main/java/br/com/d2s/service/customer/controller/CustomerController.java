package br.com.d2s.service.customer.controller;

import br.com.d2s.service.customer.dto.CustomerDto;
import br.com.d2s.service.customer.dto.PostUserDto;
import br.com.d2s.service.customer.service.CustomerService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.Objects;
import java.util.UUID;

@RestController
@RequestMapping("/{version}/customer")
@AllArgsConstructor
public class CustomerController {
    private final CustomerService customerService;

    @PostMapping(version = "v1")
    public void postUser(@RequestBody @Valid PostUserDto dto, @AuthenticationPrincipal Jwt jwt) {
        customerService.save(UUID.fromString(Objects.requireNonNull(jwt.getSubject())), dto);
    }

    @PostMapping(path = "/register", version = "v1")
    @ResponseStatus(HttpStatus.CREATED)
    public void register(@RequestBody @Valid PostUserDto dto, @AuthenticationPrincipal Jwt jwt) {
        customerService.save(UUID.fromString(Objects.requireNonNull(jwt.getSubject())), dto);
    }

    @GetMapping(value = "/me", version = "v1")
    public CustomerDto.Response me(@AuthenticationPrincipal Jwt jwt) {
        return customerService.getById(UUID.fromString(Objects.requireNonNull(jwt.getSubject())));
    }

    @PatchMapping(version = "v1")
    public void patchCustomer(@RequestBody @Valid PostUserDto dto, @AuthenticationPrincipal Jwt jwt) {
        customerService.update(UUID.fromString(Objects.requireNonNull(jwt.getSubject())), dto);
    }
}

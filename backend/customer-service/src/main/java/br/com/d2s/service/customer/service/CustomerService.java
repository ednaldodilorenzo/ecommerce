package br.com.d2s.service.customer.service;

import br.com.d2s.ecommerce.commons.event.CustomerIdentityProvisioned;
import br.com.d2s.ecommerce.commons.event.EventEnvelope;
import br.com.d2s.service.customer.dto.CustomerDto;
import br.com.d2s.service.customer.dto.PostUserDto;
import br.com.d2s.service.customer.model.User;

import java.util.UUID;

public interface CustomerService {

    void save(UUID id, PostUserDto dto);

    void update(UUID id, PostUserDto dto);

    CustomerDto.Response getById(UUID id);

    void addCustomerProvisionedIdentity(EventEnvelope<CustomerIdentityProvisioned> dto);
}

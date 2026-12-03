package br.com.d2s.service.customer.service;

import br.com.d2s.ecommerce.commons.event.*;
import br.com.d2s.ecommerce.commons.exception.APIException;
import br.com.d2s.ecommerce.commons.exception.APIExceptionType;
import br.com.d2s.service.customer.dao.CustomerDao;
import br.com.d2s.service.customer.dto.CustomerDto;
import br.com.d2s.service.customer.dto.PostUserDto;
import br.com.d2s.service.customer.mapper.UserMapper;
import br.com.d2s.service.customer.model.User;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@AllArgsConstructor
public class CustomerServiceImpl implements CustomerService {
    private final CustomerDao customerDao;
    private final OutboxEventService outboxEventService;
    private final UserMapper userMapper;

    @Override
    @Transactional
    public void save(UUID id, PostUserDto dto) {
        if (customerDao.existsByEmailOrCpfAndIdNot(dto.email(), dto.cpf(), id)) {
            throw new APIException(APIExceptionType.CONFLICT, "EMAIL_OR_CPF_ALREADY_EXISTS");
        }

        var customer = customerDao.findById(id);

        customer.ifPresentOrElse(
                c -> userMapper.updateEntityFromDto(dto, c),
                () -> {
                    User user = userMapper.toUser(dto);
                    user.setId(id);
                    customerDao.save(user);
                }
        );
    }

    @Override
    @Transactional
    public void update(UUID id, PostUserDto dto) {
        var customer = customerDao.findById(id).orElseThrow(
                () -> new APIException(APIExceptionType.NOT_FOUND, "Customer not found")
        );

        userMapper.updateEntityFromDto(dto, customer);
    }

    @Override
    public CustomerDto.Response getById(UUID id) {
        var customer = customerDao.findById(id).orElseThrow(
                () -> new APIException(APIExceptionType.NOT_FOUND, "Customer not found")
        );
        return new CustomerDto.Response(customer.getName(), customer.getEmail(), customer.getCpf());
    }

    @Override
    @Transactional
    public void addCustomerProvisionedIdentity(EventEnvelope<CustomerIdentityProvisioned> event) {
        User user =
                customerDao.findById(event.data().customerId()).orElseThrow(() -> new APIException(APIExceptionType.NOT_FOUND, "CUSTOMER_NOT_FOUND"));
        if (user.getIdentity() != null && user.getIdentity().equals(event.data().identityId())) {
            return;
        }
        user.setIdentity(event.data().identityId());
        var customerIdentityRegistered =
                new CustomerIdentityRegistered(event.data().identityId());
        outboxEventService.addEvent(event.aggregateId(), "Customer", event.eventType(), EcommerceTopic.CUSTOMER_IDENTITY_REGISTERED, customerIdentityRegistered);
    }
}

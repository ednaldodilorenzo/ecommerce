package br.com.d2s.service.customer.service;

import br.com.d2s.ecommerce.commons.event.EcommerceEvent;
import br.com.d2s.ecommerce.commons.event.EcommerceTopic;
import br.com.d2s.ecommerce.commons.event.IdentityInvitationRequestedEvent;
import br.com.d2s.service.customer.dto.SignupStartDto;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final OutboxEventService outboxEventService;

    @Override
    public void initSignup(SignupStartDto dto) {
        var invitationId = UUID.randomUUID();
        var identityInvitationEvent = IdentityInvitationRequestedEvent
                .builder()
                .invitationId(invitationId)
                .email(dto.email())
                .build();
        outboxEventService.addEvent(
                invitationId,
                "User",
                EcommerceEvent.IDENTITY_INVITATION_REQUESTED.getValue(),
                EcommerceTopic.IDENTITY_INVITATION_REQUESTED,
                identityInvitationEvent);
    }
}

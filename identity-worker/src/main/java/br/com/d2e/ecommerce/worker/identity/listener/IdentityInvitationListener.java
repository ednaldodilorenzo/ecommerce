package br.com.d2e.ecommerce.worker.identity.listener;

import br.com.d2e.ecommerce.worker.identity.infrastructure.KeycloakIdentityProvider;
import br.com.d2s.ecommerce.commons.event.CustomerIdentityRegistered;
import br.com.d2s.ecommerce.commons.event.EcommerceTopic;
import br.com.d2s.ecommerce.commons.event.EventEnvelope;
import br.com.d2s.ecommerce.commons.event.IdentityInvitationRequestedEvent;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
@RequiredArgsConstructor
public class IdentityInvitationListener implements EventListener {

    private final ObjectMapper objectMapper;
    private final KeycloakIdentityProvider identityProvider;

    @KafkaListener(topics = EcommerceTopic.IDENTITY_INVITATION_REQUESTED, groupId = "identity-registered")
    public void listen(String payload) throws JsonProcessingException {

        var event = objectMapper.readValue(payload,
                new TypeReference<EventEnvelope<IdentityInvitationRequestedEvent>>() {});

        UUID identityId = identityProvider
                .findByEmail(event.data().email())
                .orElseGet(() -> identityProvider.createIdentity(event.data().invitationId(), event.data().email()));

        identityProvider.sendPasswordSetupEmail(identityId);
    }
}

package br.com.d2s.ecommerce.commons.event;

import lombok.Builder;

import java.util.UUID;

@Builder
public record IdentityInvitationRequestedEvent(UUID invitationId, String email) {
}

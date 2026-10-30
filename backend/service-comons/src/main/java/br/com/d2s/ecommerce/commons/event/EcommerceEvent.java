package br.com.d2s.ecommerce.commons.event;

import lombok.Getter;

@Getter
public enum EcommerceEvent {
    CUSTOMER_IDENTITY_PROVISIONED("customer.identity.provisioned"),
    CUSTOMER_REGISTRATION_REQUESTED("customer.registration.requested"),
    IDENTITY_INVITATION_REQUESTED("identity.invitation.requested");

    final String value;

    EcommerceEvent(String value) {
        this.value = value;
    }

}


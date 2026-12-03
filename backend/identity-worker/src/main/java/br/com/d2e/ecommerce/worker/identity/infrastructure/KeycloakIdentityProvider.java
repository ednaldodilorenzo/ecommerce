package br.com.d2e.ecommerce.worker.identity.infrastructure;

import br.com.d2e.ecommerce.worker.identity.config.KeyCloakAdminConfig;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;

import java.net.URI;
import java.util.*;

@Component
public class KeycloakIdentityProvider {

    private static final String CUSTOMER_ID_ATTRIBUTE = "customerId";
    private static final String INVITATION_ID_ATTRIBUTE = "invitation-uuid";
    private final RestClient restClient;
    private final KeyCloakAdminConfig properties;

    public KeycloakIdentityProvider(RestClient.Builder restClientBuilder, KeyCloakAdminConfig properties) {
        this.restClient = restClientBuilder.baseUrl(properties.baseUrl()).build();

        this.properties = properties;
    }

    public Optional<UUID> findByEmail(String email) {
        var accessToken = obtainAccessToken();
        List<KeycloakUserResponse> users =
                restClient.get().uri(uriBuilder ->
                        uriBuilder
                                .path("/admin/realms/{realm}/users")
                                .queryParam("email", email)
                                .queryParam("exact", true)
                                .queryParam("max", 2)
                                .build(properties.realm()))
                        .headers(headers ->
                                headers.setBearerAuth(accessToken))
                        .retrieve()
                        .body(new ParameterizedTypeReference<List<KeycloakUserResponse>>() {
                });

        List<KeycloakUserResponse> exactMatches =
                Optional.ofNullable(users)
                        .orElseGet(Collections::emptyList)
                        .stream()
                        .filter(user ->
                                containsCustomerEmail(user, email)).toList();

        if (exactMatches.isEmpty()) {
            return Optional.empty();
        }

        return Optional.of(UUID.fromString(exactMatches.getFirst().id()));
    }

    public Optional<UUID> findByCustomerId(UUID customerId) {
        String accessToken = obtainAccessToken();
        List<KeycloakUserResponse> users = restClient.get().uri(uriBuilder -> uriBuilder.path("/admin/realms/{realm}/users").queryParam("q", CUSTOMER_ID_ATTRIBUTE + ":" + customerId).queryParam("briefRepresentation", false).queryParam("max", 2).build(properties.realm())).headers(headers -> headers.setBearerAuth(accessToken)).retrieve().body(new ParameterizedTypeReference<List<KeycloakUserResponse>>() {
        });

        List<KeycloakUserResponse> exactMatches = Optional.ofNullable(users).orElseGet(Collections::emptyList).stream().filter(user -> containsCustomerId(user, customerId)).toList();

        if (exactMatches.isEmpty()) {
            return Optional.empty();
        }

        if (exactMatches.size() > 1) {
//            throw new DuplicateKeycloakIdentityException(
//                    customerId,
//                    exactMatches.stream()
//                            .map(KeycloakUserResponse::id)
//                            .toList()
//            );
        }

        return Optional.of(UUID.fromString(exactMatches.getFirst().id()));
    }

    private boolean containsCustomerId(KeycloakUserResponse user, UUID customerId) {
        if (user.attributes() == null) {
            return false;
        }

        List<String> values = user
                .attributes()
                .getOrDefault(CUSTOMER_ID_ATTRIBUTE, Collections.emptyList());

        return values
                .stream()
                .filter(Objects::nonNull)
                .anyMatch(customerId.toString()::equals);
    }

    private boolean containsCustomerEmail(KeycloakUserResponse user, String email) {
        return user.email() != null && user.email().equalsIgnoreCase(email);
    }

    public UUID createIdentity(UUID customerId, String email, String password, String firstName, String lastName) {
        String accessToken = obtainAccessToken();

        var request = new KeycloakCreateUserRequest(email, email, firstName, lastName, true, false,
                List.of(new KeycloakCredential("password", password, false)), Map.of(CUSTOMER_ID_ATTRIBUTE,
                List.of(customerId.toString())));

        URI location = restClient.post().uri("/admin/realms/{realm}/users", properties.realm()).contentType(MediaType.APPLICATION_JSON).headers(headers -> headers.setBearerAuth(accessToken)).body(request).retrieve().toBodilessEntity().getHeaders().getLocation();

        if (location == null) {
            throw new IllegalStateException("Keycloak não retornou o identificador da identidade");
        }

        String path = location.getPath();
        String identityId = path.substring(path.lastIndexOf('/') + 1);

        return UUID.fromString(identityId);
    }

    public UUID createIdentity(UUID invitationId, String email) {
        String accessToken = obtainAccessToken();

        var request = KeycloakCreateUserRequest
                .builder()
                .username(email)
                .email(email)
                .emailVerified(false)
                .enabled(true)
                .attributes(Map.of(INVITATION_ID_ATTRIBUTE, List.of(invitationId.toString())))
                .build();

        URI location = restClient
                .post()
                .uri("/admin/realms/{realm}/users",
                        properties.realm())
                .contentType(MediaType.APPLICATION_JSON)
                .headers(headers ->
                        headers
                                .setBearerAuth(accessToken))
                .body(request)
                .retrieve()
                .toBodilessEntity()
                .getHeaders()
                .getLocation();

        if (location == null) {
            throw new IllegalStateException("Keycloak não retornou o identificador da identidade");
        }

        String path = location.getPath();
        String identityId = path.substring(path.lastIndexOf('/') + 1);

        return UUID.fromString(identityId);
    }

    private String obtainAccessToken() {
        MultiValueMap<String, String> form = new LinkedMultiValueMap<>();
        form.add("grant_type", "client_credentials");
        form.add("client_id", properties.clientId());
        form.add("client_secret", properties.clientSecret());

        KeycloakTokenResponse response = restClient.post().uri("/realms/{realm}/protocol/openid-connect/token", properties.realm()).contentType(MediaType.APPLICATION_FORM_URLENCODED).body(form).retrieve().body(KeycloakTokenResponse.class);

        if (response == null || response.accessToken() == null) {
            throw new IllegalStateException("Não foi possível obter o token administrativo do Keycloak");
        }

        return response.accessToken();
    }

    public void sendPasswordSetupEmail(UUID identityId) {
        IO.println(properties.signupRedirectUri());
        restClient.put()
                .uri(uriBuilder -> uriBuilder
                        .path("/admin/realms/{realm}/users/{userId}/execute-actions-email")
                        .queryParam("lifespan", 900)
                        .queryParam("client_id", properties.signupClientId())
                        .queryParam("redirect_uri", properties.signupRedirectUri())
                        .build(properties.realm(), identityId)
                )
                .headers(headers -> headers.setBearerAuth(obtainAccessToken()))
                .contentType(MediaType.APPLICATION_JSON)
                .body(List.of("UPDATE_PASSWORD", "VERIFY_EMAIL"))
                .retrieve()
                .toBodilessEntity();
    }
}
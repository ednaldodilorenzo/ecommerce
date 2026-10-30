package br.com.d2e.ecommerce.worker.identity.listener;

import com.fasterxml.jackson.core.JsonProcessingException;

public interface EventListener {

    void listen(String payload) throws JsonProcessingException;
}

package com.wipro.gateway;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.route.Route;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.mock.http.server.reactive.MockServerHttpRequest;
import org.springframework.mock.web.server.MockServerWebExchange;
import reactor.core.publisher.Mono;

import java.util.Map;
import java.util.stream.Collectors;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(properties = "eureka.client.enabled=false")
class GatewayRoutingTest {

    @Autowired
    private RouteLocator routeLocator;

    @Autowired
    private GatewayLoggingFilter loggingFilter;

    @Test
    void shouldRegisterEurekaLoadBalancedRoutesForAllThreeServices() {
        Map<String, String> routeUris = routeLocator.getRoutes()
                .collectList()
                .block()
                .stream()
                .collect(Collectors.toMap(Route::getId, r -> r.getUri().toString()));

        assertThat(routeUris)
                .containsEntry("student-service-route", "lb://STUDENT-SERVICE")
                .containsEntry("course-service-route", "lb://COURSE-SERVICE")
                .containsEntry("marks-service-route", "lb://MARKS-SERVICE");
    }

    @Test
    void shouldAttachGatewayHeaderViaGlobalFilter() {
        MockServerWebExchange exchange = MockServerWebExchange.from(
                MockServerHttpRequest.get("/api/students/1").build()
        );
        GatewayFilterChain chain = ex -> Mono.empty();

        loggingFilter.filter(exchange, chain).block();

        assertThat(exchange.getResponse().getHeaders().getFirst("X-Gateway-Routed-By"))
                .isEqualTo("api-gateway");
    }
}

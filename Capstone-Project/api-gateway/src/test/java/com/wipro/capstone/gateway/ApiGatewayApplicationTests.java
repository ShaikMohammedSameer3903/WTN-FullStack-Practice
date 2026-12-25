package com.wipro.capstone.gateway;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.cloud.gateway.route.RouteDefinitionLocator;
import org.springframework.test.context.ActiveProfiles;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("test")
class ApiGatewayApplicationTests {

    @Autowired
    private RouteDefinitionLocator routeDefinitionLocator;

    @Test
    void contextLoadsAndConfiguresAllCapstoneRoutes() {
        var routeIds = routeDefinitionLocator.getRouteDefinitions()
                .map(def -> def.getId())
                .collectList()
                .block();

        assertThat(routeIds).contains(
                "auth-service-route",
                "student-service-route",
                "course-service-route",
                "marks-service-route"
        );
    }
}

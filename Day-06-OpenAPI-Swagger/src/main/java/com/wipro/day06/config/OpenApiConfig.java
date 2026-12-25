package com.wipro.day06.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI studentOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("Student Management OpenAPI Specification")
                        .version("1.0.0")
                        .description("Day 06 - Comprehensive OpenAPI 3 & Swagger UI documentation for Student CRUD endpoints")
                        .contact(new Contact().name("Wipro TalentNext").email("training@wipro.edu"))
                        .license(new License().name("Apache 2.0").url("https://www.apache.org/licenses/LICENSE-2.0")))
                .servers(List.of(
                        new Server().url("http://localhost:8086").description("Local Day-06 Server")
                ));
    }
}

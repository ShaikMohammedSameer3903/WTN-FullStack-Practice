package com.wipro.eurekaserver;

import com.netflix.eureka.EurekaServerContext;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.ApplicationContext;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(properties = {
        "eureka.server.enable-self-preservation=false",
        "eureka.client.register-with-eureka=false",
        "eureka.client.fetch-registry=false"
})
class EurekaServerApplicationTests {

    @Autowired
    private ApplicationContext context;

    @Autowired(required = false)
    private EurekaServerContext eurekaServerContext;

    @Test
    void contextAndEurekaServerRegistryShouldLoad() {
        assertThat(context.getBean(EurekaServerApplication.class)).isNotNull();
        assertThat(eurekaServerContext).isNotNull();
        assertThat(eurekaServerContext.getRegistry().getSortedApplications()).isEmpty();
    }
}

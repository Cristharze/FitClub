package com.fitclub.socio.infrastructure.adapter.out.persistence;

import com.fitclub.socio.infrastructure.adapter.out.persistence.entity.SocioJpaEntity;
import com.fitclub.socio.infrastructure.adapter.out.persistence.repository.SpringDataSocioRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.springframework.transaction.annotation.Transactional;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;

@Testcontainers
@SpringBootTest
@Transactional
class SocioRepositoryIntegrationTest {

    @Container
    @ServiceConnection
    static final PostgreSQLContainer<?> postgres =
            new PostgreSQLContainer<>(
                    "postgres:16-alpine"
            );

    @Autowired
    private SpringDataSocioRepository repository;

    @Test
    @DisplayName(
            "Repositorio de socio guarda y recupera usando PostgreSQL real"
    )
    void guardaYRecuperaSocio() {

        var socio =
                new SocioJpaEntity(
                        null,
                        "Socio Integración",
                        "integracion@fitclub.test",
                        "70000000",
                        LocalDate.now()
                );

        var guardado =
                repository.saveAndFlush(socio);

        var encontrado =
                repository.findById(
                        guardado.getId()
                );

        assertThat(encontrado)
                .isPresent();

        assertThat(
                encontrado.get().getEmail()
        ).isEqualTo(
                "integracion@fitclub.test"
        );
    }
}
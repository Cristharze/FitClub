package com.parkflow.aula.data;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.parkflow.aula.domain.ClienteEntity;
public interface ClienteJpa extends JpaRepository<ClienteEntity,Long> {
    boolean existsByCorreoIgnoreCase(String correo);
    Optional<ClienteEntity> findByCorreoIgnoreCase(String correo);
}

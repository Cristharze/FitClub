package com.parkflow.aula.data;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.parkflow.aula.domain.VehiculoEntity;
public interface VehiculoJpa extends JpaRepository<VehiculoEntity,Long> {
    List<VehiculoEntity> findByCliente_IdOrderByIdAsc(Long clienteId);
    boolean existsByCliente_Id(Long clienteId);
    boolean existsByPlacaIgnoreCase(String placa);
}

package com.parkflow.aula.service;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import com.parkflow.aula.api.VehiculoDtos;
import com.parkflow.aula.data.ClienteJpa;
import com.parkflow.aula.data.VehiculoJpa;
import com.parkflow.aula.domain.ClienteEntity;
import com.parkflow.aula.domain.VehiculoEntity;
@Service @Transactional
public class VehiculoService {
    private final ClienteJpa clientes;
    private final VehiculoJpa vehiculos;
    public VehiculoService(ClienteJpa clientes, VehiculoJpa vehiculos) {
        this.clientes=clientes; this.vehiculos=vehiculos;
    }
    private ClienteEntity existeCliente(long id) {
        return clientes.findById(id).orElseThrow(() ->
            new ResponseStatusException(HttpStatus.NOT_FOUND, "Cliente propietario no existe"));
    }
    private VehiculoEntity existeVehiculo(long id) {
        return vehiculos.findById(id).orElseThrow(() ->
            new ResponseStatusException(HttpStatus.NOT_FOUND, "Vehiculo no existe"));
    }
    @Transactional(readOnly=true)
    public List<VehiculoDtos.Response> listar(Long clienteId) {
        List<VehiculoEntity> v=clienteId == null ? vehiculos.findAll() : vehiculos.findByCliente_IdOrderByIdAsc(clienteId);
        return v.stream().map(VehiculoDtos.Response::of).toList();
    }
    @Transactional(readOnly=true)
    public VehiculoDtos.Response obtener(long id) { return VehiculoDtos.Response.of(existeVehiculo(id)); }
    public VehiculoDtos.Response crear(VehiculoDtos.Create v) {
        String placa=v.placa().trim().toUpperCase();
        if (vehiculos.existsByPlacaIgnoreCase(placa))
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Placa duplicada");
        ClienteEntity dueño=existeCliente(v.clienteId());
        return VehiculoDtos.Response.of(vehiculos.saveAndFlush(new VehiculoEntity(dueño,placa,v.marca().trim(),v.modelo().trim())));
    }
    public VehiculoDtos.Response editar(long id, VehiculoDtos.Update v) {
        VehiculoEntity actual=existeVehiculo(id);
        if (!actual.getVersion().equals(v.version()))
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Version desactualizada: recargar vehiculo");
        String placa=v.placa().trim().toUpperCase();
        // Consulta global sencilla, suficiente para datos de laboratorio.
        if (vehiculos.findAll().stream().anyMatch(o -> !o.getId().equals(id) && o.getPlaca().equalsIgnoreCase(placa)))
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Placa duplicada");
        ClienteEntity dueño=existeCliente(v.clienteId());
        actual.actualizar(dueño,placa,v.marca().trim(),v.modelo().trim());
        return VehiculoDtos.Response.of(vehiculos.saveAndFlush(actual));
    }
    public void eliminar(long id) { vehiculos.delete(existeVehiculo(id)); vehiculos.flush(); }
}

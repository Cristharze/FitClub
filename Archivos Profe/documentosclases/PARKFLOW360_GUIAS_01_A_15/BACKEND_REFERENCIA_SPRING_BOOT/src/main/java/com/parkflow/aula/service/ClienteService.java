package com.parkflow.aula.service;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import com.parkflow.aula.api.ClienteDtos;
import com.parkflow.aula.data.ClienteJpa;
import com.parkflow.aula.data.VehiculoJpa;
import com.parkflow.aula.domain.ClienteEntity;
@Service @Transactional
public class ClienteService {
    private final ClienteJpa clientes;
    private final VehiculoJpa vehiculos;
    public ClienteService(ClienteJpa clientes, VehiculoJpa vehiculos) {
        this.clientes=clientes; this.vehiculos=vehiculos;
    }
    @Transactional(readOnly=true)
    public List<ClienteDtos.Response> listar() {
        return clientes.findAll().stream().map(ClienteDtos.Response::of).toList();
    }
    @Transactional(readOnly=true)
    public ClienteDtos.Response obtener(long id) { return ClienteDtos.Response.of(existe(id)); }
    private ClienteEntity existe(long id) {
        return clientes.findById(id).orElseThrow(() ->
            new ResponseStatusException(HttpStatus.NOT_FOUND, "Cliente no encontrado"));
    }
    public ClienteDtos.Response crear(ClienteDtos.Create c) {
        String correo=c.correo().trim().toLowerCase();
        if (clientes.existsByCorreoIgnoreCase(correo))
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Correo ya registrado");
        return ClienteDtos.Response.of(clientes.saveAndFlush(new ClienteEntity(c.nombre().trim(), correo, c.activo())));
    }
    public ClienteDtos.Response editar(long id, ClienteDtos.Update c) {
        ClienteEntity actual=existe(id);
        if (!actual.getVersion().equals(c.version()))
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Version desactualizada: recargar cliente");
        String correo=c.correo().trim().toLowerCase();
        var otro=clientes.findByCorreoIgnoreCase(correo);
        if (otro.isPresent() && !otro.get().getId().equals(id))
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Correo ya registrado");
        actual.actualizar(c.nombre().trim(),correo,c.activo());
        return ClienteDtos.Response.of(clientes.saveAndFlush(actual));
    }
    public void eliminar(long id) {
        ClienteEntity c=existe(id);
        if (vehiculos.existsByCliente_Id(id))
            throw new ResponseStatusException(HttpStatus.CONFLICT, "El cliente tiene vehiculos");
        clientes.delete(c); clientes.flush();
    }
}

package com.parkflow.aula.api;
import java.util.List;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import com.parkflow.aula.service.ClienteService;
@RestController @RequestMapping("/api/clientes")
public class ClienteController {
    private final ClienteService service;
    public ClienteController(ClienteService service) { this.service=service; }
    @GetMapping public List<ClienteDtos.Response> listar() { return service.listar(); }
    @GetMapping("/{id}") public ClienteDtos.Response obtener(@PathVariable long id) { return service.obtener(id); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public ClienteDtos.Response crear(@RequestBody @Valid ClienteDtos.Create c) { return service.crear(c); }
    @PutMapping("/{id}") public ClienteDtos.Response editar(@PathVariable long id,
        @RequestBody @Valid ClienteDtos.Update c) { return service.editar(id,c); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void borrar(@PathVariable long id) { service.eliminar(id); }
}

package com.parkflow.aula.api;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import com.parkflow.aula.service.VehiculoService;
@RestController @RequestMapping("/api/vehiculos")
public class VehiculoController {
    private final VehiculoService service;
    public VehiculoController(VehiculoService service) { this.service=service; }
    @GetMapping public List<VehiculoDtos.Response> listar(@RequestParam(required=false) Long clienteId) {
        return service.listar(clienteId);
    }
    @GetMapping("/{id}") public VehiculoDtos.Response obtener(@PathVariable long id) { return service.obtener(id); }
    @PostMapping @ResponseStatus(HttpStatus.CREATED)
    public VehiculoDtos.Response crear(@RequestBody @Valid VehiculoDtos.Create v) { return service.crear(v); }
    @PutMapping("/{id}") public VehiculoDtos.Response editar(@PathVariable long id,
        @RequestBody @Valid VehiculoDtos.Update v) { return service.editar(id,v); }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT)
    public void borrar(@PathVariable long id) { service.eliminar(id); }
    @PostMapping(path="/{id}/foto",consumes=MediaType.MULTIPART_FORM_DATA_VALUE)
    public Map<String,Object> foto(@PathVariable long id,@RequestParam("foto") MultipartFile foto) throws IOException {
        service.obtener(id); // 404 si no existe vehículo
        if (foto.isEmpty() || foto.getSize() > 4_000_000)
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Imagen vacia o superior a 4MB");
        byte[] bytes=foto.getBytes();
        boolean jpg=bytes.length>2 && (bytes[0]&0xff)==0xff && (bytes[1]&0xff)==0xd8;
        boolean png=bytes.length>7 && (bytes[0]&0xff)==0x89 && bytes[1]==0x50 && bytes[2]==0x4e && bytes[3]==0x47;
        if (!jpg && !png)
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Solo archivos JPEG o PNG verificables");
        Path directorio=Path.of("archivos-dev").toAbsolutePath();
        Files.createDirectories(directorio);
        String nombre=UUID.randomUUID()+(png ? ".png" : ".jpg");
        Files.write(directorio.resolve(nombre),bytes);
        return Map.of("filename",nombre,"size",bytes.length,"vehicleId",id);
    }
}

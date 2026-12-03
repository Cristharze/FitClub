package com.fitclub.socio.infrastructure.adapter.in.web;

import com.fitclub.socio.application.port.in.SocioUseCase;
import com.fitclub.socio.domain.exception.SocioNoEncontradoException;
import com.fitclub.socio.infrastructure.adapter.out.file.FotoStorage;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

/** POST /api/socios/{id}/foto. La seguridad de /api/socios/** ya exige ADMINISTRADOR o RECEPCION. */
@RestController
@RequestMapping("/api/socios")
public class SocioFotoController {

    private final SocioUseCase socioUseCase;
    private final FotoStorage fotoStorage;

    public SocioFotoController(SocioUseCase socioUseCase, FotoStorage fotoStorage) {
        this.socioUseCase = socioUseCase;
        this.fotoStorage = fotoStorage;
    }

    public record FotoResponseDTO(String filename, long size, Long socioId) {
    }

    @PostMapping(value = "/{id}/foto", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<FotoResponseDTO> subir(
            @PathVariable Long id,
            @RequestParam("foto") MultipartFile foto) throws IOException {

        socioUseCase.buscarPorId(id)
                .orElseThrow(() -> new SocioNoEncontradoException(id));

        var guardada = fotoStorage.guardar(id, foto.getBytes());

        return ResponseEntity.status(201)
                .body(new FotoResponseDTO(guardada.nombre(), guardada.tamano(), id));
    }
}

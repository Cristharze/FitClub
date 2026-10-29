package com.fitclub.auth.infrastructure.adapter.in.web;

import com.fitclub.auth.application.port.in.UsuarioUseCase;
import com.fitclub.auth.domain.exception.UsuarioNoEncontradoException;
import com.fitclub.auth.infrastructure.adapter.in.web.dto.UsuarioActualizarRequestDTO;
import com.fitclub.auth.infrastructure.adapter.in.web.dto.UsuarioRequestDTO;
import com.fitclub.auth.infrastructure.adapter.in.web.dto.UsuarioResponseDTO;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
@RequiredArgsConstructor
public class UsuarioController {
    private final UsuarioUseCase useCase;

    @PostMapping
    public ResponseEntity<UsuarioResponseDTO> crear(
            @Valid @RequestBody UsuarioRequestDTO request) {

        var usuario = useCase.crear(
                request.nombre(),
                request.email(),
                request.password(),
                request.rol(),
                request.socioId(),
                request.instructorId()
        );

        return ResponseEntity.status(201)
                .body(toResponse(usuario));
    }

    @GetMapping
    public List<UsuarioResponseDTO> listar() {
        return useCase.listar()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @GetMapping("/{id}")
    public UsuarioResponseDTO buscarPorId(
            @PathVariable Long id) {

        var usuario = useCase.buscarPorId(id)
                .orElseThrow(() ->
                        new UsuarioNoEncontradoException(id));

        return toResponse(usuario);
    }

    @PutMapping("/{id}")
    public UsuarioResponseDTO actualizar(
            @PathVariable Long id,
            @Valid
            @RequestBody
            UsuarioActualizarRequestDTO request) {

        var usuario = useCase.actualizar(
                id,
                request.nombre(),
                request.email(),
                request.password(),
                request.rol(),
                request.activo(),
                request.socioId(),
                request.instructorId()
        );

        return toResponse(usuario);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(
            @PathVariable Long id) {

        useCase.eliminar(id);

        return ResponseEntity.noContent().build();
    }

    private UsuarioResponseDTO toResponse(
            com.fitclub.auth.domain.model.Usuario usuario) {

        return new UsuarioResponseDTO(
                usuario.getId(),
                usuario.getNombre(),
                usuario.getEmail(),
                usuario.getRol(),
                usuario.getActivo(),
                usuario.getSocioId(),
                usuario.getInstructorId()
        );
    }
}
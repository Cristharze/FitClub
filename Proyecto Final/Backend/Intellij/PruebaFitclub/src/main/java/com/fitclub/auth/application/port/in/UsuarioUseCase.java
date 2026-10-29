package com.fitclub.auth.application.port.in;

import com.fitclub.auth.domain.model.Rol;
import com.fitclub.auth.domain.model.Usuario;

import java.util.List;
import java.util.Optional;

public interface UsuarioUseCase {
    Usuario crear(
            String nombre,
            String email,
            String password,
            Rol rol,
            Long socioId,
            Long instructorId
    );

    Usuario actualizar(
            Long id,
            String nombre,
            String email,
            String password,
            Rol rol,
            Boolean activo,
            Long socioId,
            Long instructorId
    );

    void eliminar(Long id);
    List<Usuario> listar();
    Optional<Usuario> buscarPorId(Long id);
}
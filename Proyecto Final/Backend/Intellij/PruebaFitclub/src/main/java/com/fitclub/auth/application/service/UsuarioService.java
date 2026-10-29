package com.fitclub.auth.application.service;

import com.fitclub.auth.application.port.in.UsuarioUseCase;
import com.fitclub.auth.application.port.out.PasswordEncoderPort;
import com.fitclub.auth.application.port.out.UsuarioRepositoryPort;
import com.fitclub.auth.domain.exception.UsuarioNoEncontradoException;
import com.fitclub.auth.domain.model.Rol;
import com.fitclub.auth.domain.model.Usuario;
import com.fitclub.instructor.application.port.in.InstructorUseCase;
import com.fitclub.socio.application.port.in.SocioUseCase;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UsuarioService implements UsuarioUseCase {
    private final UsuarioRepositoryPort repository;
    private final PasswordEncoderPort passwordEncoder;
    private final InstructorUseCase instructorUseCase;
    private final SocioUseCase socioUseCase;

    @Override
    @Transactional
    public Usuario crear(
            String nombre,
            String email,
            String password,
            Rol rol,
            Long socioId,
            Long instructorId) {

        if (repository.buscarPorEmail(email).isPresent()) {
            throw new IllegalArgumentException(
                    "Ya existe un usuario con ese email"
            );
        }

        validarPerfil(
                rol,
                socioId,
                instructorId,
                null
        );

        return repository.guardar(
                new Usuario(
                        null,
                        nombre,
                        email,
                        passwordEncoder.codificar(password),
                        rol,
                        true,
                        socioId,
                        instructorId
                )
        );
    }

    @Override
    @Transactional
    public Usuario actualizar(
            Long id,
            String nombre,
            String email,
            String password,
            Rol rol,
            Boolean activo,
            Long socioId,
            Long instructorId) {

        Usuario existente = repository.buscarPorId(id)
                .orElseThrow(() ->
                        new UsuarioNoEncontradoException(id));

        repository.buscarPorEmail(email)
                .filter(usuario ->
                        !usuario.getId().equals(id))
                .ifPresent(usuario -> {
                    throw new IllegalArgumentException(
                            "Ya existe un usuario con ese email"
                    );
                });

        validarPerfil(
                rol,
                socioId,
                instructorId,
                existente
        );

        existente.setNombre(nombre);
        existente.setEmail(email);
        existente.setRol(rol);
        existente.setActivo(activo);
        existente.setSocioId(socioId);
        existente.setInstructorId(instructorId);

        if (password != null && !password.isBlank()) {
            existente.setPassword(
                    passwordEncoder.codificar(password)
            );
        }

        return repository.guardar(existente);
    }

    @Override
    @Transactional
    public void eliminar(Long id) {
        Usuario usuario = repository.buscarPorId(id)
                .orElseThrow(() ->
                        new UsuarioNoEncontradoException(id));

        usuario.setActivo(false);

        repository.guardar(usuario);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Usuario> listar() {
        return repository.listar();
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<Usuario> buscarPorId(Long id) {
        return repository.buscarPorId(id);
    }

    private void validarPerfil(
            Rol rol,
            Long socioId,
            Long instructorId,
            Usuario usuarioActual) {

        if (rol == Rol.SOCIO) {
            if (socioId == null || instructorId != null) {
                throw new IllegalArgumentException(
                        "El usuario SOCIO debe estar vinculado a un socio"
                );
            }

            socioUseCase.buscarPorId(socioId)
                    .orElseThrow(() ->
                            new IllegalArgumentException(
                                    "El socio no existe"
                            ));

            boolean mismoSocio =
                    usuarioActual != null
                            && socioId.equals(
                            usuarioActual.getSocioId()
                    );

            if (!mismoSocio
                    && repository.existePorSocioId(socioId)) {
                throw new IllegalArgumentException(
                        "El socio ya tiene un usuario"
                );
            }

            return;
        }

        if (rol == Rol.INSTRUCTOR) {
            if (instructorId == null || socioId != null) {
                throw new IllegalArgumentException(
                        "El usuario INSTRUCTOR debe estar vinculado a un instructor"
                );
            }

            instructorUseCase.buscarPorId(instructorId)
                    .orElseThrow(() ->
                            new IllegalArgumentException(
                                    "El instructor no existe"
                            ));

            boolean mismoInstructor =
                    usuarioActual != null
                            && instructorId.equals(
                            usuarioActual.getInstructorId()
                    );

            if (!mismoInstructor
                    && repository.existePorInstructorId(
                    instructorId
            )) {
                throw new IllegalArgumentException(
                        "El instructor ya tiene un usuario"
                );
            }

            return;
        }

        if (socioId != null || instructorId != null) {
            throw new IllegalArgumentException(
                    "ADMINISTRADOR y RECEPCION no deben tener perfil asociado"
            );
        }
    }
}
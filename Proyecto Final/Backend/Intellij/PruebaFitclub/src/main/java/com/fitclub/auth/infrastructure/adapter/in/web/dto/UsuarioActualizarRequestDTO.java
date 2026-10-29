package com.fitclub.auth.infrastructure.adapter.in.web.dto;

import com.fitclub.auth.domain.model.Rol;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record UsuarioActualizarRequestDTO(
        @NotBlank String nombre,
        @NotBlank @Email String email,
        @Size(min = 8) String password,
        @NotNull Rol rol,
        @NotNull Boolean activo,
        Long socioId,
        Long instructorId
) {}
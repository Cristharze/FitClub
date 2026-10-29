package com.fitclub.horario.application.port.in;

import com.fitclub.horario.domain.model.HorarioClase;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface HorarioUseCase {
    HorarioClase registrar(HorarioClase horario);
    HorarioClase actualizar(Long id, HorarioClase horario);
    void eliminar(Long id);
    List<HorarioClase> listar();
    Optional<HorarioClase> buscarPorId(Long id);
    List<HorarioClase> listarPorInstructorYFecha(Long instructorId, LocalDate fecha);
}
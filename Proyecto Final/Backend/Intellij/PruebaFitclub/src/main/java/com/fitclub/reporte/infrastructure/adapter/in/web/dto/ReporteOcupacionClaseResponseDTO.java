package com.fitclub.reporte.infrastructure.adapter.in.web.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class ReporteOcupacionClaseResponseDTO {

    private Long claseId;
    private String clase;
    private Integer cantidadHorarios;
    private Integer cupoTotal;
    private Integer reservasActivas;
    private Integer cuposDisponibles;
    private Double porcentajeOcupacion;
}
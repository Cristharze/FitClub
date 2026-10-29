package com.fitclub.reporte.domain.model;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class ReporteOcupacionClase {

    private Long claseId;
    private String clase;
    private Integer cantidadHorarios;
    private Integer cupoTotal;
    private Integer reservasActivas;
    private Integer cuposDisponibles;
    private Double porcentajeOcupacion;
}
package com.fitclub.reporte.application.port.in;

import com.fitclub.reporte.domain.model.ReporteOcupacion;
import com.fitclub.reporte.domain.model.ReporteOcupacionClase;

public interface ReporteUseCase {

    ReporteOcupacion obtenerOcupacionPorHorario(
            Long horarioId
    );

    ReporteOcupacionClase obtenerOcupacionPorClase(
            Long claseId
    );
}
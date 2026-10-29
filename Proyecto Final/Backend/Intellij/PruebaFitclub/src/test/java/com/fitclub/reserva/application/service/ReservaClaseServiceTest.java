package com.fitclub.reserva.application.service;

import com.fitclub.auth.application.port.in.UsuarioActualUseCase;
import com.fitclub.auth.domain.model.Rol;
import com.fitclub.auth.domain.model.Usuario;
import com.fitclub.clase.application.port.in.ClaseUseCase;
import com.fitclub.clase.domain.model.Clase;
import com.fitclub.horario.application.port.in.HorarioUseCase;
import com.fitclub.horario.domain.model.HorarioClase;
import com.fitclub.membresia.application.port.in.MembresiaUseCase;
import com.fitclub.reserva.application.port.out.ReservaClaseRepositoryPort;
import com.fitclub.reserva.domain.exception.CupoCompletoException;
import com.fitclub.reserva.domain.exception.HorarioNoDisponibleParaReservaException;
import com.fitclub.reserva.domain.exception.MembresiaNoVigenteException;
import com.fitclub.reserva.domain.exception.ReservaDuplicadaException;
import com.fitclub.reserva.domain.model.EstadoReserva;
import com.fitclub.reserva.domain.model.ReservaClase;
import com.fitclub.socio.application.port.in.SocioUseCase;
import com.fitclub.socio.domain.model.Socio;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.util.ReflectionTestUtils;

import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ReservaClaseServiceTest {

    private static final long SOCIO_ID = 10L;
    private static final long HORARIO_ID = 20L;
    private static final long CLASE_ID = 30L;
    private static final long LIMITE_CANCELACION_HORAS = 2L;

    @Mock
    private ReservaClaseRepositoryPort repository;

    @Mock
    private SocioUseCase socioUseCase;

    @Mock
    private HorarioUseCase horarioUseCase;

    @Mock
    private ClaseUseCase claseUseCase;

    @Mock
    private MembresiaUseCase membresiaUseCase;

    @Mock
    private UsuarioActualUseCase usuarioActualUseCase;

    private ReservaClaseService service;

    @BeforeEach
    void setUp() {

        service =
                new ReservaClaseService(
                        repository,
                        socioUseCase,
                        horarioUseCase,
                        claseUseCase,
                        membresiaUseCase,
                        usuarioActualUseCase
                );

        ReflectionTestUtils.setField(
                service,
                "limiteCancelacionHoras",
                LIMITE_CANCELACION_HORAS
        );

        lenient()
                .when(
                        usuarioActualUseCase.obtener()
                )
                .thenReturn(
                        new Usuario(
                                1L,
                                "Usuario Test",
                                "usuario@test.com",
                                "hash",
                                Rol.RECEPCION,
                                true,
                                null,
                                null
                        )
                );
    }

    private HorarioClase horarioEnElFuturo(
            Duration margen) {

        LocalDateTime inicio =
                LocalDateTime.now()
                        .plus(margen);

        return new HorarioClase(
                HORARIO_ID,
                CLASE_ID,
                2L,
                inicio.toLocalDate(),
                inicio.toLocalTime(),
                inicio.toLocalTime()
                        .plusHours(1)
        );
    }

    private void stubSocioYHorarioValidos(
            HorarioClase horario) {

        lenient()
                .when(
                        socioUseCase.buscarPorId(
                                SOCIO_ID
                        )
                )
                .thenReturn(
                        Optional.of(
                                new Socio(
                                        SOCIO_ID,
                                        "Ana",
                                        "ana@mail.com",
                                        "999",
                                        LocalDate.now()
                                )
                        )
                );

        lenient()
                .when(
                        horarioUseCase.buscarPorId(
                                HORARIO_ID
                        )
                )
                .thenReturn(
                        Optional.of(horario)
                );
    }

    @Test
    @DisplayName(
            "registrar(): guarda reserva válida"
    )
    void registrarReservaValida() {

        var horario =
                horarioEnElFuturo(
                        Duration.ofDays(1)
                );

        stubSocioYHorarioValidos(horario);

        when(
                membresiaUseCase
                        .tieneMembresiaVigente(
                                SOCIO_ID
                        )
        ).thenReturn(true);

        when(
                repository.existeReservaActiva(
                        SOCIO_ID,
                        HORARIO_ID
                )
        ).thenReturn(false);

        when(
                claseUseCase.buscarPorId(
                        CLASE_ID
                )
        ).thenReturn(
                Optional.of(
                        new Clase(
                                CLASE_ID,
                                "Yoga",
                                "desc",
                                10
                        )
                )
        );

        when(
                repository.contarReservasActivas(
                        HORARIO_ID
                )
        ).thenReturn(3L);

        when(
                repository.guardar(
                        any(ReservaClase.class)
                )
        ).thenAnswer(
                invocation ->
                        invocation.getArgument(0)
        );

        ReservaClase resultado =
                service.registrar(
                        nuevaReserva()
                );

        assertThat(
                resultado.getEstado()
        ).isEqualTo(
                EstadoReserva.ACTIVA
        );

        assertThat(
                resultado.getUsuarioRegistro()
        ).isEqualTo(
                "usuario@test.com"
        );
    }

    @Test
    @DisplayName(
            "registrar(): rechaza sin membresía vigente"
    )
    void registrarRechazaSinMembresiaVigente() {

        var horario =
                horarioEnElFuturo(
                        Duration.ofDays(1)
                );

        stubSocioYHorarioValidos(horario);

        when(
                membresiaUseCase
                        .tieneMembresiaVigente(
                                SOCIO_ID
                        )
        ).thenReturn(false);

        assertThatThrownBy(
                () -> service.registrar(
                        nuevaReserva()
                )
        ).isInstanceOf(
                MembresiaNoVigenteException.class
        );
    }

    @Test
    @DisplayName(
            "registrar(): rechaza horario iniciado"
    )
    void registrarRechazaHorarioYaIniciado() {

        var horario =
                horarioEnElFuturo(
                        Duration.ofHours(-1)
                );

        stubSocioYHorarioValidos(horario);

        assertThatThrownBy(
                () -> service.registrar(
                        nuevaReserva()
                )
        ).isInstanceOf(
                HorarioNoDisponibleParaReservaException.class
        );
    }

    @Test
    @DisplayName(
            "registrar(): rechaza reserva duplicada"
    )
    void registrarRechazaReservaDuplicada() {

        var horario =
                horarioEnElFuturo(
                        Duration.ofDays(1)
                );

        stubSocioYHorarioValidos(horario);

        when(
                membresiaUseCase
                        .tieneMembresiaVigente(
                                SOCIO_ID
                        )
        ).thenReturn(true);

        when(
                repository.existeReservaActiva(
                        SOCIO_ID,
                        HORARIO_ID
                )
        ).thenReturn(true);

        assertThatThrownBy(
                () -> service.registrar(
                        nuevaReserva()
                )
        ).isInstanceOf(
                ReservaDuplicadaException.class
        );
    }

    @Test
    @DisplayName(
            "registrar(): rechaza cupo completo"
    )
    void registrarRechazaCupoCompleto() {

        var horario =
                horarioEnElFuturo(
                        Duration.ofDays(1)
                );

        stubSocioYHorarioValidos(horario);

        when(
                membresiaUseCase
                        .tieneMembresiaVigente(
                                SOCIO_ID
                        )
        ).thenReturn(true);

        when(
                repository.existeReservaActiva(
                        SOCIO_ID,
                        HORARIO_ID
                )
        ).thenReturn(false);

        when(
                claseUseCase.buscarPorId(
                        CLASE_ID
                )
        ).thenReturn(
                Optional.of(
                        new Clase(
                                CLASE_ID,
                                "Yoga",
                                "desc",
                                10
                        )
                )
        );

        when(
                repository.contarReservasActivas(
                        HORARIO_ID
                )
        ).thenReturn(10L);

        assertThatThrownBy(
                () -> service.registrar(
                        nuevaReserva()
                )
        ).isInstanceOf(
                CupoCompletoException.class
        );
    }

    @Test
    @DisplayName(
            "cancelar(): con anticipación no es tardía"
    )
    void cancelarDentroDelPlazoNoEsTardia() {

        var horario =
                horarioEnElFuturo(
                        Duration.ofHours(
                                LIMITE_CANCELACION_HORAS
                                        + 5
                        )
                );

        var reserva =
                reservaActiva();

        when(
                repository.buscarPorId(1L)
        ).thenReturn(
                Optional.of(reserva)
        );

        when(
                horarioUseCase.buscarPorId(
                        HORARIO_ID
                )
        ).thenReturn(
                Optional.of(horario)
        );

        when(
                repository.guardar(
                        any(ReservaClase.class)
                )
        ).thenAnswer(
                invocation ->
                        invocation.getArgument(0)
        );

        ReservaClase resultado =
                service.cancelar(1L);

        assertThat(
                resultado.getEstado()
        ).isEqualTo(
                EstadoReserva.CANCELADA
        );

        assertThat(
                resultado.getCancelacionTardia()
        ).isFalse();

        assertThat(
                resultado.getUsuarioCancelacion()
        ).isEqualTo(
                "usuario@test.com"
        );
    }

    @Test
    @DisplayName(
            "cancelar(): dentro del límite es tardía"
    )
    void cancelarDentroDelLimiteEsTardia() {

        var horario =
                horarioEnElFuturo(
                        Duration.ofMinutes(30)
                );

        var reserva =
                reservaActiva();

        when(
                repository.buscarPorId(1L)
        ).thenReturn(
                Optional.of(reserva)
        );

        when(
                horarioUseCase.buscarPorId(
                        HORARIO_ID
                )
        ).thenReturn(
                Optional.of(horario)
        );

        when(
                repository.guardar(
                        any(ReservaClase.class)
                )
        ).thenAnswer(
                invocation ->
                        invocation.getArgument(0)
        );

        ReservaClase resultado =
                service.cancelar(1L);

        assertThat(
                resultado.getCancelacionTardia()
        ).isTrue();
    }

    private ReservaClase nuevaReserva() {

        return new ReservaClase(
                null,
                SOCIO_ID,
                HORARIO_ID,
                null,
                null,
                null,
                null,
                null,
                null
        );
    }

    private ReservaClase reservaActiva() {

        return new ReservaClase(
                1L,
                SOCIO_ID,
                HORARIO_ID,
                LocalDateTime.now(),
                EstadoReserva.ACTIVA,
                null,
                false,
                "usuario@test.com",
                null
        );
    }
}
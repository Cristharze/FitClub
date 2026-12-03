import { describe, expect, it } from 'vitest';
import { MEMBRESIAS, SOCIOS } from '../src/data/demoData';
import { correoEnUso, membresiasDe, puedeEliminarSocio, socioExiste } from '../src/domain/reglas';
import { decidirEnvio } from '../src/domain/sincronizacion';
import { estadoInicial, fitclubReducer, siguienteId } from '../src/state/fitclubReducer';

describe('Relacion Socio - Membresia (1:N)', () => {
  it('Ana tiene dos membresias', () => expect(membresiasDe(1, MEMBRESIAS)).toHaveLength(2));
  it('Diego no tiene membresias', () => expect(membresiasDe(4, MEMBRESIAS)).toHaveLength(0));
  it('Ana no se puede eliminar', () => expect(puedeEliminarSocio(1, MEMBRESIAS)).toBe(false));
  it('Diego si se puede eliminar', () => expect(puedeEliminarSocio(4, MEMBRESIAS)).toBe(true));
  it('detecta un correo repetido sin importar mayusculas', () =>
    expect(correoEnUso(SOCIOS, 'ANA@ejemplo.test')).toBe(true));
  it('solo acepta socios existentes', () => expect(socioExiste(SOCIOS, 88)).toBe(false));
  it('genera el siguiente id local', () => expect(siguienteId(SOCIOS)).toBe(5));
});

describe('Reducer', () => {
  it('no elimina un socio con membresias', () => {
    const estado = fitclubReducer(estadoInicial, { type: 'SOCIO_ELIMINAR', id: 1 });
    expect(estado.socios).toHaveLength(4);
  });
  it('elimina un socio sin membresias sin modificar el estado anterior', () => {
    const estado = fitclubReducer(estadoInicial, { type: 'SOCIO_ELIMINAR', id: 4 });
    expect(estado.socios).toHaveLength(3);
    expect(estadoInicial.socios).toHaveLength(4);
  });
  it('cancelar es un borrado logico', () => {
    const estado = fitclubReducer(estadoInicial, { type: 'MEMBRESIA_CANCELAR', id: 102 });
    expect(estado.membresias).toHaveLength(MEMBRESIAS.length);
    expect(estado.membresias.find((m) => m.id === 102)?.estado).toBe('CANCELADA');
  });
});

describe('Sincronizacion sin conexion', () => {
  const base = { nombre: 'Ana', email: 'ana@ejemplo.test', telefono: '70011111' };
  const cambio = { ...base, nombre: 'Ana Maria' };
  it('envia si el servidor no cambio', () => expect(decidirEnvio(base, cambio, base)).toBe('ENVIAR'));
  it('no repite un cambio ya aplicado', () =>
    expect(decidirEnvio(base, cambio, cambio)).toBe('YA_APLICADO'));
  it('detecta un conflicto', () =>
    expect(decidirEnvio(base, cambio, { ...base, nombre: 'Otra' })).toBe('CONFLICTO'));
});

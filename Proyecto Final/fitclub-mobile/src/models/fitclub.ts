// Un modelo describe la forma de los datos: no guarda registros reales.
// Los campos reflejan Socio y Membresia del backend PruebaFitclub.
export type Socio = Readonly<{
  id: number;
  nombre: string;
  email: string;
  telefono: string;
  fechaRegistro: string;
}>;

export type Plan = Readonly<{
  id: number;
  nombre: string;
  duracionDias: number;
}>;

export type EstadoMembresia = 'ACTIVA' | 'VENCIDA' | 'SUSPENDIDA' | 'CANCELADA';

export type Membresia = Readonly<{
  id: number;
  socioId: number;
  planId: number;
  fechaInicio: string;
  fechaFin: string;
  estado: EstadoMembresia;
}>;

export type Seccion = 'socios' | 'membresias';

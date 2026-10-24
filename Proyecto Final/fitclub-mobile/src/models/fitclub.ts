// Un modelo describe la forma de los datos: no guarda registros reales.
// Los campos reflejan Socio y Membresia del backend PruebaFitclub.
export type Socio = Readonly<{
  id: number;
  nombre: string;
  email: string;
}>;

export type EstadoMembresia = 'ACTIVA' | 'VENCIDA' | 'SUSPENDIDA' | 'CANCELADA';

export type Membresia = Readonly<{
  id: number;
  socioId: number;
  plan: string;
  fechaInicio: string;
  fechaFin: string;
  estado: EstadoMembresia;
}>;

export type Seccion = 'socios' | 'membresias';

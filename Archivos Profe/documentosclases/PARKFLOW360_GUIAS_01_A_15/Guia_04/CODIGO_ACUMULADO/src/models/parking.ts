// Un modelo describe la forma de los datos: no guarda registros reales.
export type Cliente = Readonly<{
  id: number;
  nombre: string;
  correo: string;
  activo: boolean;
}>;

export type Vehiculo = Readonly<{
  id: number;
  clienteId: number;
  placa: string;
  marca: string;
  modelo: string;
}>;

export type Seccion = 'clientes' | 'vehiculos';

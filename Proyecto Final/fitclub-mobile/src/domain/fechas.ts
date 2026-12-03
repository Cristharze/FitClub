/** Suma dias a una fecha AAAA-MM-DD. Usa UTC solo como calendario, sin zona horaria. */
export function sumarDias(fecha: string, dias: number): string {
  const [anio, mes, dia] = fecha.split('-').map(Number);
  return new Date(Date.UTC(anio, mes - 1, dia + dias)).toISOString().slice(0, 10);
}

/** Fecha de hoy del telefono en formato AAAA-MM-DD (sin convertir a UTC). */
export function fechaDeHoy(ahora: Date = new Date()): string {
  const dos = (n: number) => String(n).padStart(2, '0');
  return `${ahora.getFullYear()}-${dos(ahora.getMonth() + 1)}-${dos(ahora.getDate())}`;
}

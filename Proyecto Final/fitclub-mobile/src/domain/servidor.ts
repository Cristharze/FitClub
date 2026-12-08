/** Acepta IPv4 o nombre de host, con puerto y /api opcionales. */
export function normalizarUrlServidor(valor: string): string {
  const texto = valor.trim();
  const partes = /^(?:(https?):\/\/)?([a-z0-9.-]+)(?::(\d{1,5}))?(?:\/api\/?|\/)?$/i.exec(texto);
  if (!partes) {
    throw new Error('Usa una IP o URL HTTP(S), sin credenciales ni rutas adicionales.');
  }

  const [, esquema, host, puerto] = partes;
  const protocolo = esquema?.toLowerCase() ?? 'http';
  const nombre = host.toLowerCase();
  const etiquetas = nombre.split('.');
  const hostValido = etiquetas.every((e) =>
    /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(e),
  );
  const esIp = /^[0-9.]+$/.test(nombre);
  const ipValida = etiquetas.length === 4 && etiquetas.every((e) =>
    /^(0|[1-9]\d{0,2})$/.test(e) && Number(e) <= 255,
  );
  if (!hostValido || (esIp && !ipValida)) {
    throw new Error('La direccion del servidor no es valida.');
  }
  if (puerto && (Number(puerto) < 1 || Number(puerto) > 65535)) {
    throw new Error('El puerto debe estar entre 1 y 65535.');
  }
  // Si solo se escribe la IP, usamos el puerto local de Spring Boot.
  const puertoFinal = puerto ? `:${Number(puerto)}` : esquema ? '' : ':8080';
  return `${protocolo}://${nombre}${puertoFinal}/api`;
}

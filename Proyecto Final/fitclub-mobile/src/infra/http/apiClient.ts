import { tokenStorage } from '../../security/tokenStorage';

import { obtenerApiUrl } from './serverConfig';

/** El servidor SI respondio, pero con un error. status es el codigo HTTP. */
export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

let avisarSesionVencida: (() => void) | null = null;

/** AuthContext se registra aqui para enterarse de un 401. */
export function alVencerSesion(accion: (() => void) | null) {
  avisarSesionVencida = accion;
}

export async function apiRequest<T>(
  ruta: string,
  opciones: RequestInit = {},
  tokenLogin?: string,
): Promise<T> {
  if (!ruta.startsWith('/')) throw new Error('La ruta debe comenzar con /');
  const url = obtenerApiUrl();
  // Login y health son publicos: no deben enviar el JWT.
  const publica = ruta === '/auth/login' || ruta === '/health';
  const token = publica ? null : tokenLogin ?? await tokenStorage.leer();
  if (url !== obtenerApiUrl()) {
    throw new Error('Cambio el servidor. Repite la operacion.');
  }
  const control = new AbortController();
  const limite = setTimeout(() => control.abort(), 10000);
  let respuesta: Response;
  let texto: string;
  try {
    respuesta = await fetch(`${url}${ruta}`, {
      ...opciones,
      signal: control.signal,
      headers: {
        Accept: 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...opciones.headers,
      },
    });
    texto = await respuesta.text();
  } catch {
    // Aqui no hubo respuesta: falla de red o tiempo agotado.
    throw new Error(
      control.signal.aborted
        ? 'El servidor no respondio en 10 segundos.'
        : 'No se pudo conectar: revisa el backend, la URL y el emulador.',
    );
  } finally {
    clearTimeout(limite);
  }

  if (url !== obtenerApiUrl() ||
      (!publica && !tokenLogin && token !== await tokenStorage.leer())) {
    throw new Error('Cambio la sesion o el servidor. Repite la operacion.');
  }

  let datos: unknown = null;
  let esJson = true;
  if (texto) {
    try {
      datos = JSON.parse(texto);
    } catch {
      esJson = false;
    }
  }
  if (!respuesta.ok) {
    // 401 con token = vencido o no valido: se cierra la sesion.
    // 403 NO la cierra: la sesion es valida, pero el rol no tiene permiso.
    if (respuesta.status === 401 && token && !tokenLogin &&
        url === obtenerApiUrl() && (await tokenStorage.leer()) === token) {
      await tokenStorage.borrar();
      avisarSesionVencida?.();
    }
    // El backend de FitClub manda el motivo en el campo "message".
    const detalle =
      datos && typeof datos === 'object' && 'message' in datos
        ? String(datos.message)
        : `Respuesta HTTP ${respuesta.status}`;
    throw new ApiError(respuesta.status, detalle);
  }
  if (!esJson) throw new ApiError(502, 'El servidor no envio JSON valido.');
  return datos as T;
}

export function jsonBody(datos: unknown): RequestInit {
  return { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) };
}

/** Texto para mostrar al usuario segun el tipo de fallo. */
export function mensajeDeError(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 403) return 'HTTP 403: tu rol no tiene permiso para esta accion.';
    return `HTTP ${error.status}: ${error.message}`;
  }
  return error instanceof Error ? error.message : 'Error no identificado';
}

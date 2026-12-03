import { tokenStorage } from '../../security/tokenStorage';

/** La URL sale de .env (raiz del proyecto). 10.0.2.2 es tu PC vista desde el emulador. */
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://10.0.2.2:8080/api';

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

export async function apiRequest<T>(ruta: string, opciones: RequestInit = {}): Promise<T> {
  if (!ruta.startsWith('/')) throw new Error('La ruta debe comenzar con /');
  // El login no lleva token: es la peticion que sirve para conseguirlo.
  const token = ruta === '/auth/login' ? null : await tokenStorage.leer().catch(() => null);
  const control = new AbortController();
  const limite = setTimeout(() => control.abort(), 10000);
  let respuesta: Response;
  let texto: string;
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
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
    if (respuesta.status === 401 && token && (await tokenStorage.leer()) === token) {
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

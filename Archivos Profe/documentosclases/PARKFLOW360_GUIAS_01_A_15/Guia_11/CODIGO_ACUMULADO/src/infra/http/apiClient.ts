import { tokenStorage } from '../../security/tokenStorage';
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://10.0.2.2:8080/api';
export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); this.name = 'ApiError'; }
}
/** Incluye Bearer si existe token. Nunca enviar tokens a dominios externos. */
export async function apiRequest<T>(ruta: string, opciones: RequestInit = {}): Promise<T> {
  if (!ruta.startsWith('/')) throw new Error('La ruta debe comenzar con /');
  const token = await tokenStorage.leer();
  const controller = new AbortController(); const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const respuesta = await fetch(`${API_URL}${ruta}`, { ...opciones, signal: controller.signal,
      headers: { Accept: 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}), ...opciones.headers },
    });
    const texto = await respuesta.text(); let datos: unknown = null;
    if (texto) {
      try { datos = JSON.parse(texto); }
      catch { throw new ApiError(502, 'El servidor no envió JSON válido.'); }
    }
    if (!respuesta.ok) {
      const detalle = datos && typeof datos === 'object' && 'message' in datos
        ? String((datos as { message: unknown }).message) : `Respuesta HTTP ${respuesta.status}`;
      throw new ApiError(respuesta.status, detalle);
    }
    return datos as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error instanceof Error && error.name === 'AbortError') throw new Error('Tiempo de espera agotado.');
    throw new Error('Error de conexión. Comprueba la URL y el backend.');
  } finally { clearTimeout(timeout); }
}
export function jsonBody(datos: unknown): RequestInit {
  return { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) };
}

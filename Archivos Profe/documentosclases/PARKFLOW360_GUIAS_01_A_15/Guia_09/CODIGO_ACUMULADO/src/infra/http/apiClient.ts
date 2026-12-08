/** CONFIGURACIÓN: .env en raíz -> EXPO_PUBLIC_API_URL=http://10.0.2.2:8080/api */
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://10.0.2.2:8080/api';
export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); this.name = 'ApiError'; }
}
export async function apiRequest<T>(ruta: string, opciones: RequestInit = {}): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const respuesta = await fetch(`${API_URL}${ruta}`, {
      ...opciones,
      signal: controller.signal,
      headers: { Accept: 'application/json', ...opciones.headers },
    });
    const texto = await respuesta.text();
    let datos: unknown = null;
    if (texto) {
      try { datos = JSON.parse(texto); }
      catch { throw new ApiError(502, 'El servidor no envió JSON válido.'); }
    }
    if (!respuesta.ok) {
      const detalle = datos && typeof datos === 'object' && 'message' in datos
        ? String((datos as { message: unknown }).message) : `Respuesta HTTP ${respuesta.status}`;
      throw new ApiError(respuesta.status, detalle);
    }
    return datos as T; // Los DTO concretos se verifican en la capa apropiada.
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error instanceof Error && error.name === 'AbortError') throw new Error('El servidor no respondió en 10 segundos.');
    throw new Error('No se pudo conectar: revisa backend, URL y emulador Android.');
  } finally { clearTimeout(timeout); }
}
export function jsonBody(datos: unknown): RequestInit {
  return { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) };
}

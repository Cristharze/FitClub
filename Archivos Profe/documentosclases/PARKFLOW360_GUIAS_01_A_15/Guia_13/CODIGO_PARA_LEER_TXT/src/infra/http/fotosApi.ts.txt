import { API_URL } from './apiClient';
import { tokenStorage } from '../../security/tokenStorage';
export type FotoRespuesta = { filename: string; size: number; vehicleId: number };
/** React Native envía archivo usando uri, name y type; NO definir Content-Type multipart manualmente. */
export async function enviarFotoVehiculo(
  vehiculoId: number, uri: string, mimeType = 'image/jpeg'
): Promise<FotoRespuesta> {
  const token = await tokenStorage.leer();
  if (!token) throw new Error('Debes iniciar sesión antes de subir una foto.');
  const formulario = new FormData();
  formulario.append('foto', { uri, name: `vehiculo_${vehiculoId}.jpg`, type: mimeType } as unknown as Blob);
  const respuesta = await fetch(`${API_URL}/vehiculos/${vehiculoId}/foto`, {
    method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: formulario,
  });
  const texto = await respuesta.text();
  let data: unknown = null;
  try { data = texto ? JSON.parse(texto) : null; } catch { throw new Error('El backend no devolvió JSON válido.'); }
  if (!respuesta.ok) {
    const razon = data && typeof data === 'object' && 'message' in data ? String((data as { message: unknown }).message) : '';
    throw new Error(`Subida fallida HTTP ${respuesta.status}. ${razon}`);
  }
  return data as FotoRespuesta;
}

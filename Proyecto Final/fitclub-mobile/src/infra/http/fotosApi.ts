import { File } from 'expo-file-system';
import type { FotoElegida } from '../../domain/fotos';
import { apiRequest } from './apiClient';

export type FotoRespuesta = { filename: string; size: number; socioId: number };

/**
 * Subida multipart. El fetch de Expo no acepta { uri } como la guia:
 * necesita una parte con bytes(). No se define Content-Type: lo pone fetch con su boundary.
 */
export function enviarFotoSocio(socioId: number, foto: FotoElegida) {
  const archivo = new File(foto.uri);
  const parte = {
    name: `socio_${socioId}.${foto.mimeType === 'image/png' ? 'png' : 'jpg'}`,
    type: foto.mimeType,
    bytes: () => archivo.bytes(),
  };
  const formulario = new FormData();
  formulario.append('foto', parte as unknown as Blob);
  return apiRequest<FotoRespuesta>(`/socios/${socioId}/foto`, { method: 'POST', body: formulario });
}

/** Mismas reglas que el backend: JPEG o PNG y como maximo 4 MB. */
export const MAXIMO_BYTES = 4 * 1024 * 1024;

export type FotoElegida = { uri: string; mimeType: 'image/jpeg' | 'image/png' };

type Elegida = { uri: string; mimeType?: string | null; fileSize?: number | null };

function tipoPorExtension(uri: string): string {
  if (/\.png$/i.test(uri)) return 'image/png';
  return /\.jpe?g$/i.test(uri) ? 'image/jpeg' : '';
}

export function revisarFoto(elegida: Elegida): { foto: FotoElegida } | { error: string } {
  const tipo = elegida.mimeType ?? tipoPorExtension(elegida.uri);
  if (tipo !== 'image/jpeg' && tipo !== 'image/png') {
    return { error: 'Solo se aceptan imagenes JPEG o PNG.' };
  }
  if ((elegida.fileSize ?? 0) > MAXIMO_BYTES) {
    return { error: 'La imagen supera los 4 MB.' };
  }
  return { foto: { uri: elegida.uri, mimeType: tipo } };
}

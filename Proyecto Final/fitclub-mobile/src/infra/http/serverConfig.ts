import * as SecureStore from 'expo-secure-store';
import { normalizarUrlServidor } from '../../domain/servidor';

const CLAVE = 'fitclub_api_url';
export const URL_EMULADOR = 'http://10.0.2.2:8080/api';
let urlActual = normalizarUrlServidor(
  process.env.EXPO_PUBLIC_API_URL ?? URL_EMULADOR,
);

export function obtenerApiUrl() {
  return urlActual;
}

/** Se carga antes de recuperar la sesion. */
export async function cargarApiUrl() {
  const guardada = await SecureStore.getItemAsync(CLAVE);
  if (guardada) urlActual = normalizarUrlServidor(guardada);
  return urlActual;
}

export async function guardarApiUrl(valor: string) {
  const url = normalizarUrlServidor(valor);
  await SecureStore.setItemAsync(CLAVE, url);
  urlActual = url;
  return url;
}

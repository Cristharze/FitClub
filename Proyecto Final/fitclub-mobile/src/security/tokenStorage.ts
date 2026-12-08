import * as SecureStore from 'expo-secure-store';
import type { SesionGuardada } from '../models/auth';

const CLAVE = 'fitclub_session_v3';

/** Guarda el JWT y el perfil de la sesion, nunca la contrasena. */
export const tokenStorage = {
  async leerSesion(): Promise<SesionGuardada | null> {
    const texto = await SecureStore.getItemAsync(CLAVE);
    return texto ? JSON.parse(texto) as SesionGuardada : null;
  },
  async leer() {
    return (await this.leerSesion())?.token ?? null;
  },
  guardar: (sesion: SesionGuardada) =>
    SecureStore.setItemAsync(CLAVE, JSON.stringify(sesion)),
  borrar: () => SecureStore.deleteItemAsync(CLAVE),
};

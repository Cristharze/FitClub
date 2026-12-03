import * as SecureStore from 'expo-secure-store';

const CLAVE = 'fitclub_access_token';

/** Solo se guarda el token (cifrado por Android). Nunca la contrasena. */
export const tokenStorage = {
  leer: () => SecureStore.getItemAsync(CLAVE),
  guardar: (token: string) => SecureStore.setItemAsync(CLAVE, token),
  borrar: () => SecureStore.deleteItemAsync(CLAVE),
};

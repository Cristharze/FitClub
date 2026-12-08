import * as SecureStore from 'expo-secure-store';
const TOKEN_KEY = 'parkflow_access_token';
/** Guardar solo tokens; nunca contraseñas en el dispositivo. */
export const tokenStorage = {
  leer: () => SecureStore.getItemAsync(TOKEN_KEY),
  guardar: (token: string) => SecureStore.setItemAsync(TOKEN_KEY, token),
  borrar: () => SecureStore.deleteItemAsync(TOKEN_KEY),
};

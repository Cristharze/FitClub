import { useCallback, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { mensajeDeError } from '../infra/http/apiClient';

/** Para POST, PUT y DELETE: evita el doble envio y muestra el error del servidor. */
export function useEnvio() {
  const ocupado = useRef(false);
  const [enviando, setEnviando] = useState(false);

  const enviar = useCallback(async (titulo: string, accion: () => Promise<void>) => {
    if (ocupado.current) return;
    ocupado.current = true;
    setEnviando(true);
    try {
      await accion();
    } catch (e) {
      Alert.alert(titulo, mensajeDeError(e));
    } finally {
      ocupado.current = false;
      setEnviando(false);
    }
  }, []);

  return { enviando, enviar };
}

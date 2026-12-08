import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { mensajeDeError } from '../infra/http/apiClient';

/**
 * Pide datos cada vez que la pantalla vuelve a estar visible.
 * `pedir` debe ser estable (usar useCallback) para no repetir la peticion sin fin.
 */
export function useCarga<T>(pedir: () => Promise<T>) {
  const [datos, setDatos] = useState<T | null>(null);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);
  // Cada peticion tiene un turno: solo la ultima puede cambiar la pantalla.
  const turno = useRef(0);

  const recargar = useCallback(async () => {
    const mio = ++turno.current;
    setCargando(true);
    setDatos(null);
    setError('');
    try {
      const respuesta = await pedir();
      if (mio === turno.current) setDatos(respuesta);
    } catch (e) {
      if (mio === turno.current) setError(mensajeDeError(e));
    } finally {
      if (mio === turno.current) setCargando(false);
    }
  }, [pedir]);

  useFocusEffect(
    useCallback(() => {
      void recargar();
      return () => {
        turno.current += 1;
      };
    }, [recargar]),
  );

  return { datos, error, cargando, recargar };
}

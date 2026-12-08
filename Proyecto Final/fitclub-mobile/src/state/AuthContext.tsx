import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { alVencerSesion, apiRequest, ApiError, jsonBody } from '../infra/http/apiClient';
import { cargarApiUrl, guardarApiUrl, obtenerApiUrl } from '../infra/http/serverConfig';
import { puedeGestionar } from '../domain/permisos';
import { normalizarUrlServidor } from '../domain/servidor';
import type { SesionGuardada, UsuarioActual } from '../models/auth';
import { seleccionarCache } from '../offline/cache';
import { tokenStorage } from '../security/tokenStorage';

type LoginResponse = { token: string };
type Sesion = {
  token: string | null;
  usuario: UsuarioActual | null;
  cargando: boolean;
  aviso: string;
  apiUrl: string;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  cambiarServidor: (valor: string) => Promise<void>;
};

const AuthContext = createContext<Sesion | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [sesion, setSesion] = useState<SesionGuardada | null>(null);
  const [cargando, setCargando] = useState(true);
  const [aviso, setAviso] = useState('');
  const [apiUrl, setApiUrl] = useState(obtenerApiUrl);
  const ocupado = useRef(false);

  function aplicarSesion(valor: SesionGuardada | null) {
    seleccionarCache(valor && puedeGestionar(valor.usuario.rol) ? valor.cacheId : null);
    setSesion(valor);
  }

  useEffect(() => {
    async function recuperar() {
      const url = await cargarApiUrl();
      setApiUrl(url);
      const guardada = await tokenStorage.leerSesion();
      if (!guardada || guardada.servidor !== url) {
        await tokenStorage.borrar();
        return;
      }
      try {
        // Si hay conexion, se comprueba el JWT y el rol actual.
        const usuario = await apiRequest<UsuarioActual>('/auth/me', {}, guardada.token);
        guardada.usuario = usuario;
        await tokenStorage.guardar(guardada);
      } catch (error) {
        if (error instanceof ApiError) {
          await tokenStorage.borrar();
          setAviso('La sesion ya no es valida. Vuelve a entrar.');
          return;
        }
        // Sin red: solo se recupera la identidad de la sesion anterior.
        // El backend sigue comprobando permisos en cada peticion remota.
      }
      aplicarSesion(guardada);
    }
    recuperar()
      .catch(() => aplicarSesion(null))
      .finally(() => setCargando(false));
  }, []);

  useEffect(() => {
    alVencerSesion(() => {
      aplicarSesion(null);
      setAviso('Tu sesion vencio o ya no es valida. Vuelve a entrar.');
    });
    return () => alVencerSesion(null);
  }, []);

  async function login(email: string, password: string) {
    if (ocupado.current) throw new Error('Hay una operacion de sesion en curso.');
    ocupado.current = true;
    try {
      const servidor = obtenerApiUrl();
      const respuesta = await apiRequest<LoginResponse>('/auth/login', {
        method: 'POST',
        ...jsonBody({ email: email.trim().toLowerCase(), password }),
      });
      if (!respuesta?.token) throw new Error('El servidor no devolvio un token.');
      const usuario = await apiRequest<UsuarioActual>('/auth/me', {}, respuesta.token);
      // Identificador de la copia SQLite, no una credencial ni un permiso.
      const cacheId = `${Date.now()}_${Math.random().toString(36).slice(2)}`;
      const nueva = { token: respuesta.token, usuario, servidor, cacheId };
      await tokenStorage.guardar(nueva);
      aplicarSesion(nueva);
      setAviso('');
    } finally {
      ocupado.current = false;
    }
  }

  async function cerrarSesion() {
    await tokenStorage.borrar();
    aplicarSesion(null);
    setAviso('');
  }

  async function logout() {
    if (ocupado.current) throw new Error('Hay una operacion de sesion en curso.');
    ocupado.current = true;
    try {
      await cerrarSesion();
    } finally {
      ocupado.current = false;
    }
  }

  async function cambiarServidor(valor: string) {
    const nueva = normalizarUrlServidor(valor);
    if (nueva === obtenerApiUrl()) return;
    if (cargando || ocupado.current) throw new Error('Hay una operacion de sesion en curso.');
    ocupado.current = true;
    try {
      // No se reutiliza el JWT ni la copia offline de otro servidor.
      await cerrarSesion();
      setApiUrl(await guardarApiUrl(nueva));
    } finally {
      ocupado.current = false;
    }
  }

  return (
    <AuthContext.Provider value={{
      token: sesion?.token ?? null,
      usuario: sesion?.usuario ?? null,
      cargando, aviso, apiUrl, login, logout, cambiarServidor,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): Sesion {
  const contexto = useContext(AuthContext);
  if (!contexto) throw new Error('useAuth requiere AuthProvider en _layout.tsx');
  return contexto;
}

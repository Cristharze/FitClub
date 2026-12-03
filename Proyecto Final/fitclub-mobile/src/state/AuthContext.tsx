import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { alVencerSesion, apiRequest, jsonBody } from '../infra/http/apiClient';
import { tokenStorage } from '../security/tokenStorage';

/** Respuesta de POST /api/auth/login (LoginResponseDTO). */
type LoginResponse = { token: string };

type Sesion = {
  token: string | null;
  cargando: boolean;
  aviso: string;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<Sesion | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [cargando, setCargando] = useState(true);
  const [aviso, setAviso] = useState('');

  // Al abrir la app se recupera la sesion guardada.
  useEffect(() => {
    tokenStorage
      .leer()
      .then(setToken)
      .catch(() => setToken(null))
      .finally(() => setCargando(false));
  }, []);

  useEffect(() => {
    alVencerSesion(() => {
      setToken(null);
      setAviso('Tu sesion vencio o ya no es valida. Vuelve a entrar.');
    });
    return () => alVencerSesion(null);
  }, []);

  async function login(email: string, password: string) {
    const respuesta = await apiRequest<LoginResponse>('/auth/login', {
      method: 'POST',
      ...jsonBody({ email: email.trim().toLowerCase(), password }),
    });
    if (!respuesta?.token) throw new Error('El servidor no devolvio un token.');
    await tokenStorage.guardar(respuesta.token);
    setAviso('');
    setToken(respuesta.token);
  }

  async function logout() {
    await tokenStorage.borrar();
    setAviso('');
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ token, cargando, aviso, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): Sesion {
  const contexto = useContext(AuthContext);
  if (!contexto) throw new Error('useAuth requiere AuthProvider en _layout.tsx');
  return contexto;
}

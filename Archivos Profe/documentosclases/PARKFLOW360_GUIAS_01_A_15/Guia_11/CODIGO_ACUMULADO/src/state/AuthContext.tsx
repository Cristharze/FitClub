import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { apiRequest } from '../infra/http/apiClient';
import { tokenStorage } from '../security/tokenStorage';
type LoginResponse = { accessToken: string; expiresIn: number };
type AuthState = {
  token: string | null;
  cargando: boolean;
  login: (usuario: string, contrasena: string) => Promise<void>;
  logout: () => Promise<void>;
};
const AuthContext = createContext<AuthState | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [cargando, setCargando] = useState(true);
  useEffect(() => {
    tokenStorage.leer().then(setToken).catch(() => setToken(null)).finally(() => setCargando(false));
  }, []);
  async function login(usuario: string, contrasena: string) {
    const respuesta = await apiRequest<LoginResponse>('/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: usuario.trim(), password: contrasena }),
    });
    await tokenStorage.guardar(respuesta.accessToken);
    setToken(respuesta.accessToken);
  }
  async function logout() { await tokenStorage.borrar(); setToken(null); }
  return <AuthContext.Provider value={{ token, cargando, login, logout }}>{children}</AuthContext.Provider>;
}
export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) throw new Error('No existe AuthProvider');
  return contexto;
}

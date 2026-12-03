import { Link } from 'expo-router';
import { useCallback } from 'react';
import { Alert, Pressable, ScrollView, Text } from 'react-native';
import { EstadoCarga } from '../../components/EstadoCarga';
import { ReturnButton } from '../../components/ReturnButton';
import { useCarga } from '../../hooks/useCarga';
import { apiRequest, mensajeDeError } from '../../infra/http/apiClient';
import { useAuth } from '../../state/AuthContext';
import { ESTILOS } from '../../theme/estilos';

/** Respuesta de GET /api/auth/me */
type UsuarioActual = { nombre: string; email: string; rol: string };

/** Ruta /remoto : datos guardados en PostgreSQL. Solo se llega con sesion. */
export default function AreaProtegidaScreen() {
  const { logout } = useAuth();
  const pedir = useCallback(() => apiRequest<UsuarioActual>('/auth/me'), []);
  const { datos: usuario, error, cargando, recargar } = useCarga(pedir);

  async function salir() {
    try {
      await logout();
    } catch (e) {
      Alert.alert('No se pudo cerrar la sesion', mensajeDeError(e));
    }
  }

  return (
    <ScrollView contentContainerStyle={ESTILOS.contenido}>
      <ReturnButton destinoSiNoHayHistorial="/" />
      <Text style={ESTILOS.titulo}>Datos del servidor</Text>
      {usuario ? (
        <Text style={ESTILOS.dato}>
          {usuario.nombre} ({usuario.email}) - rol {usuario.rol}
        </Text>
      ) : null}
      <EstadoCarga cargando={cargando} error={error} alReintentar={() => void recargar()} />
      <Link href="/remoto/socios" asChild>
        <Pressable style={ESTILOS.boton} accessibilityRole="link">
          <Text style={ESTILOS.botonTexto}>Socios</Text>
        </Pressable>
      </Link>
      <Link href="/remoto/membresias" asChild>
        <Pressable style={ESTILOS.boton} accessibilityRole="link">
          <Text style={ESTILOS.botonTexto}>Membresias</Text>
        </Pressable>
      </Link>
      <Link href="/remoto/offline" asChild>
        <Pressable style={ESTILOS.botonSuave} accessibilityRole="link">
          <Text style={ESTILOS.botonSuaveTexto}>Sin conexion y sincronizacion</Text>
        </Pressable>
      </Link>
      <Link href="/remoto/fotos" asChild>
        <Pressable style={ESTILOS.botonSuave} accessibilityRole="link">
          <Text style={ESTILOS.botonSuaveTexto}>Camara y fotos</Text>
        </Pressable>
      </Link>
      <Pressable accessibilityRole="button" onPress={() => void salir()} style={ESTILOS.peligro}>
        <Text style={ESTILOS.peligroTexto}>Cerrar sesion</Text>
      </Pressable>
    </ScrollView>
  );
}

import { Link } from 'expo-router';
import { Alert, Pressable, ScrollView, Text } from 'react-native';
import { DashboardAdmin } from '../../components/DashboardAdmin';
import { ReturnButton } from '../../components/ReturnButton';
import { mensajeDeError } from '../../infra/http/apiClient';
import { useAuth } from '../../state/AuthContext';
import { ESTILOS } from '../../theme/estilos';

import { puedeGestionar } from '../../domain/permisos';

/** Ruta /remoto : datos guardados en PostgreSQL. Solo se llega con sesion. */
export default function AreaProtegidaScreen() {
  const { usuario, logout } = useAuth();
  const gestionar = puedeGestionar(usuario?.rol);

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
      {usuario?.rol === 'ADMINISTRADOR' && <DashboardAdmin />}
      {gestionar && (
        <>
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
        </>
      )}
      {usuario?.rol === 'ADMINISTRADOR' && (
        <Link href="/remoto/usuarios" asChild>
          <Pressable style={ESTILOS.boton} accessibilityRole="link">
            <Text style={ESTILOS.botonTexto}>Usuarios</Text>
          </Pressable>
        </Link>
      )}
      {usuario?.rol === 'SOCIO' && (
        <>
          <Link href="/remoto/mis-membresias" asChild>
            <Pressable style={ESTILOS.boton} accessibilityRole="link">
              <Text style={ESTILOS.botonTexto}>Mis membresias</Text>
            </Pressable>
          </Link>
          <Link href="/remoto/mis-reservas" asChild>
            <Pressable style={ESTILOS.boton} accessibilityRole="link">
              <Text style={ESTILOS.botonTexto}>Mis reservas</Text>
            </Pressable>
          </Link>
        </>
      )}
      {usuario?.rol === 'INSTRUCTOR' && (
        <Link href="/remoto/mis-horarios" asChild>
          <Pressable style={ESTILOS.boton} accessibilityRole="link">
            <Text style={ESTILOS.botonTexto}>Mis horarios</Text>
          </Pressable>
        </Link>
      )}
      <Link href="/diagnostico" asChild>
        <Pressable style={ESTILOS.botonSuave} accessibilityRole="link">
          <Text style={ESTILOS.botonSuaveTexto}>Configurar servidor / Diagnostico API</Text>
        </Pressable>
      </Link>
      <Pressable accessibilityRole="button" onPress={() => void salir()} style={ESTILOS.peligro}>
        <Text style={ESTILOS.peligroTexto}>Cerrar sesion</Text>
      </Pressable>
    </ScrollView>
  );
}

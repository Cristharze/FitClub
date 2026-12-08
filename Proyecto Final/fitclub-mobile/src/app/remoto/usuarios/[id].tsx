import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback } from 'react';
import { Alert, Pressable, ScrollView, Text } from 'react-native';
import { EstadoCarga } from '../../../components/EstadoCarga';
import { useCarga } from '../../../hooks/useCarga';
import { useEnvio } from '../../../hooks/useEnvio';
import { usuariosApi } from '../../../infra/http/usuariosApi';
import { useAuth } from '../../../state/AuthContext';
import { ESTILOS } from '../../../theme/estilos';
import { leerIdPositivo } from '../../../utils/routeParams';

export default function DetalleUsuarioScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const usuarioId = leerIdPositivo(id);
  const { usuario: sesion } = useAuth();
  const { enviando, enviar } = useEnvio();
  const pedir = useCallback(async () => {
    if (!usuarioId) throw new Error('El ID de la ruta no es valido.');
    return usuariosApi.obtener(usuarioId);
  }, [usuarioId]);
  const { datos: usuario, error, cargando, recargar } = useCarga(pedir);
  const esMiCuenta = usuarioId === sesion?.id;

  function confirmarDesactivar() {
    if (!usuario || esMiCuenta || !usuario.activo) return;
    Alert.alert('Desactivar usuario', `¿Desactivar a ${usuario.nombre}?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Desactivar', style: 'destructive',
        onPress: () => void enviar('No se pudo desactivar', async () => {
          await usuariosApi.desactivar(usuario.id);
          router.back();
        }),
      },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={ESTILOS.contenido}>
      <EstadoCarga cargando={cargando} error={error} alReintentar={() => void recargar()} />
      {usuario && (
        <>
          <Text style={ESTILOS.titulo}>{usuario.nombre}</Text>
          <Text style={ESTILOS.dato}>Correo: {usuario.email}</Text>
          <Text style={ESTILOS.dato}>Rol: {usuario.rol}</Text>
          <Text style={ESTILOS.dato}>Estado: {usuario.activo ? 'Activo' : 'Inactivo'}</Text>
          {usuario.socioId !== null && <Text style={ESTILOS.dato}>Socio ID: {usuario.socioId}</Text>}
          {usuario.instructorId !== null && (
            <Text style={ESTILOS.dato}>Instructor ID: {usuario.instructorId}</Text>
          )}
          {esMiCuenta ? (
            <Text style={ESTILOS.dato}>No puedes modificar tu propia cuenta desde este modulo.</Text>
          ) : (
            <>
              <Link
                href={{ pathname: '/remoto/usuarios/editar/[id]', params: { id: String(usuario.id) } }}
                asChild
              >
                <Pressable style={ESTILOS.botonSuave} accessibilityRole="link">
                  <Text style={ESTILOS.botonSuaveTexto}>Editar / Cambiar contraseña</Text>
                </Pressable>
              </Link>
              {usuario.activo && (
                <Pressable
                  style={ESTILOS.peligro}
                  accessibilityRole="button"
                  disabled={enviando}
                  onPress={confirmarDesactivar}
                >
                  <Text style={ESTILOS.peligroTexto}>Desactivar usuario</Text>
                </Pressable>
              )}
            </>
          )}
        </>
      )}
    </ScrollView>
  );
}

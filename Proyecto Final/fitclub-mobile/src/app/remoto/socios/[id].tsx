import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback } from 'react';
import { Alert, Pressable, ScrollView, Text } from 'react-native';
import { EmptyState } from '../../../components/EmptyState';
import { EstadoCarga } from '../../../components/EstadoCarga';
import { MembresiaCard } from '../../../components/MembresiaCard';
import { useCarga } from '../../../hooks/useCarga';
import { useEnvio } from '../../../hooks/useEnvio';
import { membresiasApi } from '../../../infra/http/membresiasApi';
import { planesApi } from '../../../infra/http/planesApi';
import { sociosApi } from '../../../infra/http/sociosApi';
import { puedeEliminar } from '../../../domain/permisos';
import { useAuth } from '../../../state/AuthContext';
import { ESTILOS } from '../../../theme/estilos';
import { leerIdPositivo } from '../../../utils/routeParams';

export default function DetalleSocioRemotoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const socioId = leerIdPositivo(id);
  const { enviando, enviar } = useEnvio();
  const { usuario } = useAuth();
  const eliminar = puedeEliminar(usuario?.rol);

  const pedir = useCallback(async () => {
    if (!socioId) throw new Error('El ID de la ruta no es valido.');
    const [socio, membresias, planes] = await Promise.all([
      sociosApi.obtener(socioId),
      membresiasApi.listar(socioId),
      planesApi.listar(),
    ]);
    return { socio, membresias, planes };
  }, [socioId]);
  const { datos, error, cargando, recargar } = useCarga(pedir);

  function confirmarEliminar(idSocio: number, nombre: string) {
    if (!eliminar) return;
    Alert.alert('Eliminar de la base de datos', `\u00bfEliminar a ${nombre}?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        // Si tiene membresias, el servidor lo rechaza con 409.
        onPress: () =>
          void enviar('No se pudo eliminar', async () => {
            await sociosApi.eliminar(idSocio);
            router.back();
          }),
      },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={ESTILOS.contenido}>
      <EstadoCarga cargando={cargando} error={error} alReintentar={() => void recargar()} />
      {datos ? (
        <>
          <Text style={ESTILOS.titulo}>{datos.socio.nombre}</Text>
          <Text style={ESTILOS.dato}>Correo: {datos.socio.email}</Text>
          <Text style={ESTILOS.dato}>Telefono: {datos.socio.telefono}</Text>
          <Text style={ESTILOS.dato}>Registrado: {datos.socio.fechaRegistro}</Text>
          <Link
            href={{ pathname: '/remoto/socios/editar/[id]', params: { id: String(datos.socio.id) } }}
            asChild
          >
            <Pressable style={ESTILOS.botonSuave} accessibilityRole="link">
              <Text style={ESTILOS.botonSuaveTexto}>Editar socio</Text>
            </Pressable>
          </Link>
          {eliminar && (
            <Pressable
              style={ESTILOS.peligro}
              accessibilityRole="button"
              disabled={enviando}
              onPress={() => confirmarEliminar(datos.socio.id, datos.socio.nombre)}
            >
              <Text style={ESTILOS.peligroTexto}>Eliminar socio</Text>
            </Pressable>
          )}
          <Text style={ESTILOS.subtitulo}>Membresias ({datos.membresias.length})</Text>
          <Link
            href={{ pathname: '/remoto/membresias/nuevo', params: { socioId: String(datos.socio.id) } }}
            asChild
          >
            <Pressable style={ESTILOS.boton} accessibilityRole="link">
              <Text style={ESTILOS.botonTexto}>+ Nueva membresia para este socio</Text>
            </Pressable>
          </Link>
          {datos.membresias.length === 0 ? (
            <EmptyState mensaje="Este socio no tiene membresias." />
          ) : (
            datos.membresias.map((m) => (
              <Pressable
                key={m.id}
                accessibilityRole="button"
                onPress={() =>
                  router.push({ pathname: '/remoto/membresias/[id]', params: { id: String(m.id) } })
                }
              >
                <MembresiaCard membresia={m} nombreSocio={datos.socio.nombre} planes={datos.planes} />
              </Pressable>
            ))
          )}
        </>
      ) : null}
    </ScrollView>
  );
}

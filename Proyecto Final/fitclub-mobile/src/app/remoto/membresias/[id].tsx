import { Link, useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';
import { Alert, Pressable, ScrollView, Text } from 'react-native';
import { EstadoCarga } from '../../../components/EstadoCarga';
import { useCarga } from '../../../hooks/useCarga';
import { useEnvio } from '../../../hooks/useEnvio';
import { nombreDePlan, sePuedeModificar } from '../../../domain/membresias';
import { membresiasApi } from '../../../infra/http/membresiasApi';
import { planesApi } from '../../../infra/http/planesApi';
import { sociosApi } from '../../../infra/http/sociosApi';
import { puedeEliminar } from '../../../domain/permisos';
import { useAuth } from '../../../state/AuthContext';
import { ESTILOS } from '../../../theme/estilos';
import { leerIdPositivo } from '../../../utils/routeParams';

export default function DetalleMembresiaRemotaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const membresiaId = leerIdPositivo(id);
  const { enviando, enviar } = useEnvio();
  const { usuario } = useAuth();
  const eliminar = puedeEliminar(usuario?.rol);

  const pedir = useCallback(async () => {
    if (!membresiaId) throw new Error('El ID de la ruta no es valido.');
    const membresia = await membresiasApi.obtener(membresiaId);
    const [socio, planes] = await Promise.all([
      sociosApi.obtener(membresia.socioId),
      planesApi.listar(),
    ]);
    return { membresia, socio, planes };
  }, [membresiaId]);
  const { datos, error, cargando, recargar } = useCarga(pedir);

  function confirmarCancelar(idMembresia: number) {
    if (!eliminar) return;
    Alert.alert('Cancelar membresia', 'Quedara como CANCELADA y no se podra modificar.', [
      { text: 'Volver', style: 'cancel' },
      {
        text: 'Cancelar membresia',
        style: 'destructive',
        onPress: () =>
          void enviar('No se pudo cancelar', async () => {
            await membresiasApi.cancelar(idMembresia);
            await recargar();
          }),
      },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={ESTILOS.contenido}>
      <EstadoCarga cargando={cargando} error={error} alReintentar={() => void recargar()} />
      {datos ? (
        <>
          <Text style={ESTILOS.titulo}>
            Plan {nombreDePlan(datos.membresia.planId, datos.planes)}
          </Text>
          <Text style={ESTILOS.dato}>Estado: {datos.membresia.estado}</Text>
          <Text style={ESTILOS.dato}>Inicio: {datos.membresia.fechaInicio}</Text>
          <Text style={ESTILOS.dato}>Fin: {datos.membresia.fechaFin}</Text>
          <Text style={ESTILOS.dato}>
            Socio: {datos.socio.nombre} (socioId {datos.membresia.socioId})
          </Text>
          {sePuedeModificar(datos.membresia) ? (
            <>
              <Link
                href={{
                  pathname: '/remoto/membresias/editar/[id]',
                  params: { id: String(datos.membresia.id) },
                }}
                asChild
              >
                <Pressable style={ESTILOS.botonSuave} accessibilityRole="link">
                  <Text style={ESTILOS.botonSuaveTexto}>Editar membresia</Text>
                </Pressable>
              </Link>
              {eliminar && (
                <Pressable
                  style={ESTILOS.peligro}
                  accessibilityRole="button"
                  disabled={enviando}
                  onPress={() => confirmarCancelar(datos.membresia.id)}
                >
                  <Text style={ESTILOS.peligroTexto}>Cancelar membresia</Text>
                </Pressable>
              )}
            </>
          ) : null}
        </>
      ) : null}
    </ScrollView>
  );
}

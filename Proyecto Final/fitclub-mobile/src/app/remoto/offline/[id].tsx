import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { EmptyState } from '../../../components/EmptyState';
import { SocioForm } from '../../../components/SocioForm';
import { useEnvio } from '../../../hooks/useEnvio';
import { mensajeDeError } from '../../../infra/http/apiClient';
import type { Socio } from '../../../models/fitclub';
import {
  buscarEnCache,
  dejarPendiente,
  descartarPendiente,
  listarPendientes,
  type Pendiente,
} from '../../../offline/cache';
import { ESTILOS } from '../../../theme/estilos';
import { leerIdPositivo } from '../../../utils/routeParams';

type Datos = { socio: Socio | null; pendiente: Pendiente | undefined };

/** Edita la copia local. NO cambia la base de datos del servidor. */
export default function EditarSinConexionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const socioId = leerIdPositivo(id);
  const { enviando, enviar } = useEnvio();
  const [datos, setDatos] = useState<Datos | null>(null);

  useEffect(() => {
    let activo = true;
    async function leer() {
      const socio = socioId ? await buscarEnCache(socioId) : null;
      const pendiente = (await listarPendientes()).find((p) => p.socioId === socioId);
      if (activo) setDatos({ socio, pendiente });
    }
    leer().catch((e) => Alert.alert('No se pudo leer la copia local', mensajeDeError(e)));
    return () => {
      activo = false;
    };
  }, [socioId]);

  if (!datos?.socio) {
    return (
      <ScrollView contentContainerStyle={ESTILOS.contenido}>
        {datos ? <EmptyState mensaje="Ese socio no esta en la copia local." /> : null}
      </ScrollView>
    );
  }
  const { socio, pendiente } = datos;

  return (
    <View style={{ flex: 1 }}>
      {pendiente ? (
        <Pressable
          accessibilityRole="button"
          style={[ESTILOS.peligro, { marginHorizontal: 18 }]}
          onPress={() =>
            void enviar('No se pudo descartar', async () => {
              await descartarPendiente(socio.id);
              router.back();
            })
          }
        >
          <Text style={ESTILOS.peligroTexto}>Descartar cambio pendiente</Text>
        </Pressable>
      ) : null}
      <SocioForm
        valorInicial={
          pendiente?.cambio ?? { nombre: socio.nombre, email: socio.email, telefono: socio.telefono }
        }
        textoBoton={enviando ? 'Guardando...' : 'Guardar como PENDIENTE'}
        alGuardar={(valor) =>
          void enviar('No se guardo', async () => {
            await dejarPendiente(socio, valor);
            Alert.alert('En cola local', 'Se enviara cuando pulses Sincronizar.');
            router.back();
          })
        }
      />
    </View>
  );
}

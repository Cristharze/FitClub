import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback } from 'react';
import { ScrollView } from 'react-native';
import { EmptyState } from '../../../components/EmptyState';
import { EstadoCarga } from '../../../components/EstadoCarga';
import { MembresiaForm } from '../../../components/MembresiaForm';
import { useCarga } from '../../../hooks/useCarga';
import { useEnvio } from '../../../hooks/useEnvio';
import { aPayload, membresiasApi } from '../../../infra/http/membresiasApi';
import { planesApi } from '../../../infra/http/planesApi';
import { sociosApi } from '../../../infra/http/sociosApi';
import { ESTILOS } from '../../../theme/estilos';
import { leerIdPositivo } from '../../../utils/routeParams';

/** Acepta ?socioId= para llegar desde la ficha de un socio. */
export default function NuevaMembresiaRemotaScreen() {
  const { socioId } = useLocalSearchParams<{ socioId?: string }>();
  const router = useRouter();
  const { enviando, enviar } = useEnvio();

  // Las opciones salen del servidor: no se puede elegir un socio que no exista.
  const pedir = useCallback(async () => {
    const [socios, planes] = await Promise.all([sociosApi.listar(), planesApi.listar()]);
    return { socios, planes };
  }, []);
  const { datos, error, cargando, recargar } = useCarga(pedir);

  if (!datos || datos.socios.length === 0 || datos.planes.length === 0) {
    return (
      <ScrollView contentContainerStyle={ESTILOS.contenido}>
        <EstadoCarga cargando={cargando} error={error} alReintentar={() => void recargar()} />
        {datos ? (
          <EmptyState mensaje="Primero debe haber al menos un socio y un plan en el servidor." />
        ) : null}
      </ScrollView>
    );
  }

  return (
    <MembresiaForm
      socios={datos.socios}
      planes={datos.planes}
      valorInicial={{ socioId: leerIdPositivo(socioId), planId: null, fechaInicio: '' }}
      textoBoton={enviando ? 'Guardando...' : 'Guardar en el servidor'}
      alGuardar={(valor) =>
        void enviar('No se guardo', async () => {
          await membresiasApi.crear(aPayload(valor));
          router.back();
        })
      }
    />
  );
}

import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback } from 'react';
import { ScrollView } from 'react-native';
import { EmptyState } from '../../../../components/EmptyState';
import { EstadoCarga } from '../../../../components/EstadoCarga';
import { MembresiaForm } from '../../../../components/MembresiaForm';
import { sePuedeModificar } from '../../../../domain/membresias';
import { useCarga } from '../../../../hooks/useCarga';
import { useEnvio } from '../../../../hooks/useEnvio';
import { aPayload, membresiasApi } from '../../../../infra/http/membresiasApi';
import { planesApi } from '../../../../infra/http/planesApi';
import { sociosApi } from '../../../../infra/http/sociosApi';
import { ESTILOS } from '../../../../theme/estilos';
import { leerIdPositivo } from '../../../../utils/routeParams';

export default function EditarMembresiaRemotaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const membresiaId = leerIdPositivo(id);
  const { enviando, enviar } = useEnvio();

  const pedir = useCallback(async () => {
    if (!membresiaId) throw new Error('El ID de la ruta no es valido.');
    const [membresia, socios, planes] = await Promise.all([
      membresiasApi.obtener(membresiaId),
      sociosApi.listar(),
      planesApi.listar(),
    ]);
    return { membresia, socios, planes };
  }, [membresiaId]);
  const { datos, error, cargando, recargar } = useCarga(pedir);

  if (!datos || !sePuedeModificar(datos.membresia)) {
    return (
      <ScrollView contentContainerStyle={ESTILOS.contenido}>
        <EstadoCarga cargando={cargando} error={error} alReintentar={() => void recargar()} />
        {datos ? (
          <EmptyState mensaje="Una membresia vencida o cancelada no se puede modificar." />
        ) : null}
      </ScrollView>
    );
  }

  const { membresia, socios, planes } = datos;
  return (
    <MembresiaForm
      socios={socios}
      planes={planes}
      valorInicial={{
        socioId: membresia.socioId,
        planId: membresia.planId,
        fechaInicio: membresia.fechaInicio,
      }}
      textoBoton={enviando ? 'Guardando...' : 'Guardar cambios'}
      alGuardar={(valor) =>
        // Cambiar de titular es enviar otro socioId en el PUT.
        void enviar('No se guardo', async () => {
          await membresiasApi.editar(membresia.id, aPayload(valor));
          router.back();
        })
      }
    />
  );
}

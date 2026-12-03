import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback } from 'react';
import { ScrollView } from 'react-native';
import { EstadoCarga } from '../../../../components/EstadoCarga';
import { SocioForm } from '../../../../components/SocioForm';
import { useCarga } from '../../../../hooks/useCarga';
import { useEnvio } from '../../../../hooks/useEnvio';
import { sociosApi } from '../../../../infra/http/sociosApi';
import { ESTILOS } from '../../../../theme/estilos';
import { leerIdPositivo } from '../../../../utils/routeParams';

export default function EditarSocioRemotoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const socioId = leerIdPositivo(id);
  const { enviando, enviar } = useEnvio();

  const pedir = useCallback(async () => {
    if (!socioId) throw new Error('El ID de la ruta no es valido.');
    return sociosApi.obtener(socioId);
  }, [socioId]);
  const { datos: socio, error, cargando, recargar } = useCarga(pedir);

  if (!socio) {
    return (
      <ScrollView contentContainerStyle={ESTILOS.contenido}>
        <EstadoCarga cargando={cargando} error={error} alReintentar={() => void recargar()} />
      </ScrollView>
    );
  }

  return (
    <SocioForm
      valorInicial={{ nombre: socio.nombre, email: socio.email, telefono: socio.telefono }}
      textoBoton={enviando ? 'Guardando...' : 'Guardar cambios'}
      alGuardar={(valor) =>
        void enviar('No se guardo', async () => {
          await sociosApi.editar(socio.id, valor);
          router.back();
        })
      }
    />
  );
}

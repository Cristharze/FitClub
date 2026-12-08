import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import { ScrollView } from 'react-native';
import { EstadoCarga } from '../../../components/EstadoCarga';
import { UsuarioForm } from '../../../components/UsuarioForm';
import { aUsuarioRequest } from '../../../domain/usuarios';
import { useCarga } from '../../../hooks/useCarga';
import { useEnvio } from '../../../hooks/useEnvio';
import { instructoresApi } from '../../../infra/http/instructoresApi';
import { sociosApi } from '../../../infra/http/sociosApi';
import { usuariosApi } from '../../../infra/http/usuariosApi';
import { ESTILOS } from '../../../theme/estilos';

export default function NuevoUsuarioScreen() {
  const router = useRouter();
  const { enviando, enviar } = useEnvio();
  const pedir = useCallback(async () => {
    const [socios, instructores] = await Promise.all([sociosApi.listar(), instructoresApi.listar()]);
    return { socios, instructores };
  }, []);
  const { datos, error, cargando, recargar } = useCarga(pedir);

  if (!datos) {
    return (
      <ScrollView contentContainerStyle={ESTILOS.contenido}>
        <EstadoCarga cargando={cargando} error={error} alReintentar={() => void recargar()} />
      </ScrollView>
    );
  }

  return (
    <UsuarioForm
      socios={datos.socios}
      instructores={datos.instructores}
      enviando={enviando}
      alGuardar={(valor) =>
        void enviar('No se creo el usuario', async () => {
          await usuariosApi.crear(aUsuarioRequest(valor));
          router.back();
        })
      }
    />
  );
}

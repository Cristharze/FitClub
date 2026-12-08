import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback } from 'react';
import { ScrollView } from 'react-native';
import { EstadoCarga } from '../../../../components/EstadoCarga';
import { UsuarioForm } from '../../../../components/UsuarioForm';
import { aUsuarioActualizarRequest, datosDeUsuario } from '../../../../domain/usuarios';
import { useCarga } from '../../../../hooks/useCarga';
import { useEnvio } from '../../../../hooks/useEnvio';
import { instructoresApi } from '../../../../infra/http/instructoresApi';
import { sociosApi } from '../../../../infra/http/sociosApi';
import { usuariosApi } from '../../../../infra/http/usuariosApi';
import { useAuth } from '../../../../state/AuthContext';
import { ESTILOS } from '../../../../theme/estilos';
import { leerIdPositivo } from '../../../../utils/routeParams';

export default function EditarUsuarioScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const usuarioId = leerIdPositivo(id);
  const { usuario: sesion } = useAuth();
  const { enviando, enviar } = useEnvio();
  const pedir = useCallback(async () => {
    if (!usuarioId) throw new Error('El ID de la ruta no es valido.');
    if (usuarioId === sesion?.id) throw new Error('No puedes modificar tu propia cuenta aqui.');
    const [usuario, socios, instructores] = await Promise.all([
      usuariosApi.obtener(usuarioId), sociosApi.listar(), instructoresApi.listar(),
    ]);
    return { usuario, socios, instructores };
  }, [usuarioId, sesion?.id]);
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
      valorInicial={datosDeUsuario(datos.usuario)}
      editando
      enviando={enviando}
      alGuardar={(valor) =>
        void enviar('No se guardaron los cambios', async () => {
          await usuariosApi.editar(datos.usuario.id, aUsuarioActualizarRequest(valor));
          router.back();
        })
      }
    />
  );
}

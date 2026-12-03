import { useRouter } from 'expo-router';
import { SocioForm } from '../../../components/SocioForm';
import { useEnvio } from '../../../hooks/useEnvio';
import { sociosApi } from '../../../infra/http/sociosApi';

export default function NuevoSocioRemotoScreen() {
  const router = useRouter();
  const { enviando, enviar } = useEnvio();

  return (
    <SocioForm
      textoBoton={enviando ? 'Guardando...' : 'Guardar en el servidor'}
      alGuardar={(valor) =>
        void enviar('No se guardo', async () => {
          await sociosApi.crear(valor);
          router.back(); // solo se vuelve si el servidor confirmo
        })
      }
    />
  );
}

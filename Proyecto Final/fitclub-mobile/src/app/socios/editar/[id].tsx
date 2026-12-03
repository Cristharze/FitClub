import { useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, View } from 'react-native';
import { EmptyState } from '../../../components/EmptyState';
import { SocioForm } from '../../../components/SocioForm';
import { correoEnUso } from '../../../domain/reglas';
import { useFitClub } from '../../../state/FitClubContext';
import { leerIdPositivo } from '../../../utils/routeParams';

/** Ruta /socios/editar/1: mismo formulario, con valores iniciales. */
export default function EditarSocioScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { socios, dispatch } = useFitClub();
  const socio = socios.find((s) => s.id === leerIdPositivo(id));

  if (!socio) {
    return (
      <View style={{ padding: 18 }}>
        <EmptyState mensaje="No se encontro el socio solicitado o su ID no es valido." />
      </View>
    );
  }

  return (
    <SocioForm
      valorInicial={{ nombre: socio.nombre, email: socio.email, telefono: socio.telefono }}
      textoBoton="Guardar cambios"
      alGuardar={(valor) => {
        if (correoEnUso(socios, valor.email, socio.id)) {
          Alert.alert('Correo repetido', 'Ya existe otro socio con ese correo.');
          return;
        }
        dispatch({ type: 'SOCIO_EDITAR', payload: { ...socio, ...valor } });
        if (router.canGoBack()) router.back();
        else router.replace({ pathname: '/socios/[id]', params: { id: String(socio.id) } });
      }}
    />
  );
}

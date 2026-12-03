import { useRouter } from 'expo-router';
import { Alert } from 'react-native';
import { SocioForm } from '../../components/SocioForm';
import { correoEnUso } from '../../domain/reglas';
import { fechaDeHoy } from '../../domain/fechas';
import { useFitClub } from '../../state/FitClubContext';
import { siguienteId } from '../../state/fitclubReducer';

/** Ruta /socios/nuevo: agrega el socio al estado compartido (en memoria). */
export default function NuevoSocioScreen() {
  const router = useRouter();
  const { socios, dispatch } = useFitClub();
  return (
    <SocioForm
      textoBoton="Crear socio"
      alGuardar={(valor) => {
        if (correoEnUso(socios, valor.email)) {
          Alert.alert('Correo repetido', 'Ya existe un socio con ese correo.');
          return;
        }
        dispatch({
          type: 'SOCIO_CREAR',
          payload: { id: siguienteId(socios), ...valor, fechaRegistro: fechaDeHoy() },
        });
        router.dismissTo('/socios');
      }}
    />
  );
}

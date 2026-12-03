import { useLocalSearchParams, useRouter } from 'expo-router';
import { MembresiaForm } from '../../components/MembresiaForm';
import { PLANES } from '../../data/demoData';
import { construirMembresia } from '../../domain/membresias';
import { useFitClub } from '../../state/FitClubContext';
import { siguienteId } from '../../state/fitclubReducer';
import { leerIdPositivo } from '../../utils/routeParams';

/** Ruta /membresias/nuevo. Con ?socioId=1 llega con el titular ya elegido. */
export default function NuevaMembresiaScreen() {
  const { socioId } = useLocalSearchParams<{ socioId?: string }>();
  const router = useRouter();
  const { socios, membresias, dispatch } = useFitClub();
  const elegido = socios.find((s) => s.id === leerIdPositivo(socioId));
  return (
    <MembresiaForm
      socios={socios}
      planes={PLANES}
      valorInicial={{ socioId: elegido?.id ?? null, planId: null, fechaInicio: '' }}
      textoBoton="Crear membresia"
      alGuardar={(valor) => {
        const membresia = construirMembresia(siguienteId(membresias), valor, PLANES);
        if (!membresia) return;
        dispatch({ type: 'MEMBRESIA_CREAR', payload: membresia });
        if (router.canGoBack()) router.back();
        else router.replace('/membresias');
      }}
    />
  );
}

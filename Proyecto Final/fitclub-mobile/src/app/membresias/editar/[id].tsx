import { useLocalSearchParams, useRouter } from 'expo-router';
import { View } from 'react-native';
import { EmptyState } from '../../../components/EmptyState';
import { MembresiaForm } from '../../../components/MembresiaForm';
import { PLANES } from '../../../data/demoData';
import { construirMembresia, sePuedeModificar } from '../../../domain/membresias';
import { useFitClub } from '../../../state/FitClubContext';
import { leerIdPositivo } from '../../../utils/routeParams';

/** Ruta /membresias/editar/102: permite cambiar plan, fecha y socio titular. */
export default function EditarMembresiaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { socios, membresias, dispatch } = useFitClub();
  const membresia = membresias.find((m) => m.id === leerIdPositivo(id));

  if (!membresia || !sePuedeModificar(membresia)) {
    return (
      <View style={{ padding: 18 }}>
        <EmptyState mensaje="La membresia no existe o ya no se puede modificar." />
      </View>
    );
  }

  return (
    <MembresiaForm
      socios={socios}
      planes={PLANES}
      valorInicial={{
        socioId: membresia.socioId,
        planId: membresia.planId,
        fechaInicio: membresia.fechaInicio,
      }}
      textoBoton="Guardar cambios"
      alGuardar={(valor) => {
        const cambiada = construirMembresia(membresia.id, valor, PLANES, membresia.estado);
        if (!cambiada) return;
        dispatch({ type: 'MEMBRESIA_EDITAR', payload: cambiada });
        if (router.canGoBack()) router.back();
        else router.replace({ pathname: '/membresias/[id]', params: { id: String(membresia.id) } });
      }}
    />
  );
}

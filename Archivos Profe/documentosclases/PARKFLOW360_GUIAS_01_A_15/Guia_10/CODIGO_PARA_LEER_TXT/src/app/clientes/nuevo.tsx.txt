import { useRouter } from 'expo-router';
import { ClienteForm } from '../../components/ClienteForm';
import { useParking } from '../../state/ParkingContext';
import { siguienteId } from '../../state/parkingReducer';
export default function NuevoCliente() {
  const router = useRouter(); const { clientes, dispatch } = useParking();
  return <ClienteForm textoBoton="Crear cliente LOCAL" alGuardar={valor => {
    dispatch({ type: 'CLIENTE_CREAR', payload: { id: siguienteId(clientes), ...valor } });
    router.replace('/clientes');
  }} />;
}

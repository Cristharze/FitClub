import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text, View } from 'react-native';
import { ClienteForm } from '../../../components/ClienteForm';
import { useParking } from '../../../state/ParkingContext';
import { leerIdPositivo } from '../../../utils/routeParams';
export default function EditarCliente() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter(); const { clientes, dispatch } = useParking();
  const cliente = clientes.find(c => c.id === leerIdPositivo(id));
  if (!cliente) return <View style={{ padding: 20 }}><Text>Cliente no encontrado.</Text></View>;
  return <ClienteForm valorInicial={{ nombre: cliente.nombre, correo: cliente.correo, activo: cliente.activo }}
    textoBoton="Guardar cambios LOCALES" alGuardar={valor => {
      dispatch({ type: 'CLIENTE_EDITAR', payload: { id: cliente.id, ...valor } });
      router.replace({ pathname: '/clientes/[id]', params: { id: String(cliente.id) } });
    }} />;
}

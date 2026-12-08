import { Alert } from 'react-native';
import { VehicleForm } from '../../components/VehicleForm';
import { CLIENTES } from '../../data/demoData';

/** GUIA 04: no persiste datos; en Guia 06 lo conectaremos al estado local. */
export default function NuevoVehiculoScreen() {
  return <VehicleForm clientes={CLIENTES} alGuardar={valor => {
    Alert.alert('Formulario correcto (sin guardar)',
      `Cliente: ${valor.clienteId}\nPlaca: ${valor.placa}\nMarca: ${valor.marca}\nModelo: ${valor.modelo}`);
  }} />;
}

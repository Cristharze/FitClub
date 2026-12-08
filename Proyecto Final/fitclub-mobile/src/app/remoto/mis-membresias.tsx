import { useCallback } from 'react';
import { ScrollView, Text } from 'react-native';
import { EmptyState } from '../../components/EmptyState';
import { EstadoCarga } from '../../components/EstadoCarga';
import { MembresiaCard } from '../../components/MembresiaCard';
import { useCarga } from '../../hooks/useCarga';
import { membresiasApi } from '../../infra/http/membresiasApi';
import { planesApi } from '../../infra/http/planesApi';
import { useAuth } from '../../state/AuthContext';
import { ESTILOS } from '../../theme/estilos';

export default function MisMembresiasScreen() {
  const { usuario } = useAuth();
  const pedir = useCallback(async () => {
    const [membresias, planes] = await Promise.all([
      membresiasApi.mias(), planesApi.listar(),
    ]);
    return { membresias, planes };
  }, []);
  const { datos, cargando, error, recargar } = useCarga(pedir);

  return (
    <ScrollView contentContainerStyle={ESTILOS.contenido}>
      <Text style={ESTILOS.titulo}>Mis membresias</Text>
      <EstadoCarga cargando={cargando} error={error} alReintentar={recargar} />
      {!cargando && !error && datos && (
        datos.membresias.length === 0
          ? <EmptyState mensaje="No tienes membresias." />
          : datos.membresias.map((m) => (
            <MembresiaCard
              key={m.id}
              membresia={m}
              nombreSocio={usuario?.nombre ?? ''}
              planes={datos.planes}
            />
          ))
      )}
    </ScrollView>
  );
}

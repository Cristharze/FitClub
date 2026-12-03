import { Link, useRouter } from 'expo-router';
import { useCallback } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { EmptyState } from '../../../components/EmptyState';
import { EstadoCarga } from '../../../components/EstadoCarga';
import { MembresiaCard } from '../../../components/MembresiaCard';
import { useCarga } from '../../../hooks/useCarga';
import { membresiasApi } from '../../../infra/http/membresiasApi';
import { planesApi } from '../../../infra/http/planesApi';
import { sociosApi } from '../../../infra/http/sociosApi';
import { ESTILOS } from '../../../theme/estilos';

export default function MembresiasRemotasScreen() {
  const router = useRouter();
  const pedir = useCallback(async () => {
    const [membresias, socios, planes] = await Promise.all([
      membresiasApi.listar(),
      sociosApi.listar(),
      planesApi.listar(),
    ]);
    return { membresias, socios, planes };
  }, []);
  const { datos, error, cargando, recargar } = useCarga(pedir);

  return (
    <FlatList
      contentContainerStyle={ESTILOS.contenido}
      data={datos?.membresias ?? []}
      keyExtractor={(m) => String(m.id)}
      ListHeaderComponent={
        <View>
          <Link href="/remoto/membresias/nuevo" asChild>
            <Pressable style={ESTILOS.boton} accessibilityRole="link">
              <Text style={ESTILOS.botonTexto}>+ Nueva membresia</Text>
            </Pressable>
          </Link>
          <EstadoCarga cargando={cargando} error={error} alReintentar={() => void recargar()} />
        </View>
      }
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          onPress={() =>
            router.push({ pathname: '/remoto/membresias/[id]', params: { id: String(item.id) } })
          }
        >
          <MembresiaCard
            membresia={item}
            nombreSocio={datos?.socios.find((s) => s.id === item.socioId)?.nombre ?? 'desconocido'}
            planes={datos?.planes}
          />
        </Pressable>
      )}
      ListEmptyComponent={
        !cargando && !error ? <EmptyState mensaje="No hay membresias en la base de datos." /> : undefined
      }
    />
  );
}

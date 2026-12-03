import { Link, useRouter } from 'expo-router';
import { FlatList, Pressable, Text, View } from 'react-native';
import { EmptyState } from '../../../components/EmptyState';
import { EstadoCarga } from '../../../components/EstadoCarga';
import { useCarga } from '../../../hooks/useCarga';
import { sociosApi } from '../../../infra/http/sociosApi';
import { ESTILOS } from '../../../theme/estilos';

export default function SociosRemotosScreen() {
  const router = useRouter();
  const { datos, error, cargando, recargar } = useCarga(sociosApi.listar);

  return (
    <FlatList
      contentContainerStyle={ESTILOS.contenido}
      data={datos ?? []}
      keyExtractor={(socio) => String(socio.id)}
      ListHeaderComponent={
        <View>
          <Link href="/remoto/socios/nuevo" asChild>
            <Pressable style={ESTILOS.boton} accessibilityRole="link">
              <Text style={ESTILOS.botonTexto}>+ Nuevo socio</Text>
            </Pressable>
          </Link>
          <EstadoCarga cargando={cargando} error={error} alReintentar={() => void recargar()} />
        </View>
      }
      renderItem={({ item }) => (
        <Pressable
          style={ESTILOS.tarjeta}
          accessibilityRole="button"
          onPress={() =>
            router.push({ pathname: '/remoto/socios/[id]', params: { id: String(item.id) } })
          }
        >
          <Text style={ESTILOS.tarjetaTitulo}>{item.nombre}</Text>
          <Text style={ESTILOS.dato}>{item.email}</Text>
        </Pressable>
      )}
      ListEmptyComponent={
        !cargando && !error ? <EmptyState mensaje="No hay socios en la base de datos." /> : undefined
      }
    />
  );
}

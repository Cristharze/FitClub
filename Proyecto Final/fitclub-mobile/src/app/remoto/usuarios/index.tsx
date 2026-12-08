import { Link, useRouter } from 'expo-router';
import { FlatList, Pressable, Text, View } from 'react-native';
import { EmptyState } from '../../../components/EmptyState';
import { EstadoCarga } from '../../../components/EstadoCarga';
import { useCarga } from '../../../hooks/useCarga';
import { usuariosApi } from '../../../infra/http/usuariosApi';
import { ESTILOS } from '../../../theme/estilos';

export default function UsuariosScreen() {
  const router = useRouter();
  const { datos, error, cargando, recargar } = useCarga(usuariosApi.listar);

  return (
    <FlatList
      contentContainerStyle={ESTILOS.contenido}
      data={datos ?? []}
      keyExtractor={(usuario) => String(usuario.id)}
      ListHeaderComponent={
        <View>
          <Text style={ESTILOS.titulo}>Usuarios del sistema</Text>
          <Link href="/remoto/usuarios/nuevo" asChild>
            <Pressable style={ESTILOS.boton} accessibilityRole="link">
              <Text style={ESTILOS.botonTexto}>+ Nuevo usuario</Text>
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
            router.push({ pathname: '/remoto/usuarios/[id]', params: { id: String(item.id) } })
          }
        >
          <Text style={ESTILOS.tarjetaTitulo}>{item.nombre}</Text>
          <Text style={ESTILOS.dato}>{item.email}</Text>
          <Text style={ESTILOS.dato}>{item.rol} - {item.activo ? 'Activo' : 'Inactivo'}</Text>
        </Pressable>
      )}
      ListEmptyComponent={
        !cargando && !error ? <EmptyState mensaje="No hay usuarios registrados." /> : undefined
      }
    />
  );
}

import { Link, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { EmptyState } from '../../components/EmptyState';
import { MembresiaNavegable } from '../../components/MembresiaNavegable';
import { ReturnButton } from '../../components/ReturnButton';
import { useFitClub } from '../../state/FitClubContext';
import { membresiasDe, puedeEliminarSocio } from '../../domain/reglas';
import { PALETTE } from '../../theme/palette';
import { leerIdPositivo } from '../../utils/routeParams';

/** Ruta /socios/1, /socios/2, etc. */
export default function DetalleSocioScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { socios, membresias: todas, dispatch } = useFitClub();
  const socioId = leerIdPositivo(id);
  const socio = socios.find((s) => s.id === socioId);

  if (!socio) {
    return (
      <View style={styles.contenido}>
        <EmptyState mensaje="No se encontro el socio solicitado o su ID no es valido." />
        <Link href="/socios" asChild>
          <Pressable style={styles.accion} accessibilityRole="link">
            <Text style={styles.accionTexto}>Ir a la lista de socios</Text>
          </Pressable>
        </Link>
      </View>
    );
  }

  // La relacion 1:N sigue siendo el mismo filtro de la Guia 02.
  const membresias = membresiasDe(socio.id, todas);

  function confirmarEliminar(socioElegido: { id: number; nombre: string }) {
    if (!puedeEliminarSocio(socioElegido.id, todas)) {
      Alert.alert('No se puede eliminar', 'Este socio tiene membresias registradas (relacion 1:N).');
      return;
    }
    Alert.alert('Confirmacion', `\u00bfEliminar a ${socioElegido.nombre}?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => {
          router.dismissTo('/socios');
          dispatch({ type: 'SOCIO_ELIMINAR', id: socioElegido.id });
        },
      },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={styles.contenido}>
      <ReturnButton destinoSiNoHayHistorial="/socios" />
      <Text style={styles.etiqueta}>SOCIO N. {socio.id}</Text>
      <Text style={styles.titulo}>{socio.nombre}</Text>
      <Text style={styles.dato}>Correo: {socio.email}</Text>
      <Text style={styles.dato}>Telefono: {socio.telefono}</Text>
      <Text style={styles.dato}>Registrado: {socio.fechaRegistro}</Text>
      <Link href={{ pathname: '/socios/editar/[id]', params: { id: String(socio.id) } }} asChild>
        <Pressable style={styles.accion} accessibilityRole="link">
          <Text style={styles.accionTexto}>Editar socio</Text>
        </Pressable>
      </Link>
      <Pressable style={styles.peligro} accessibilityRole="button" onPress={() => confirmarEliminar(socio)}>
        <Text style={styles.peligroTexto}>Eliminar socio</Text>
      </Pressable>
      <Text style={styles.subtitulo}>Membresias asociadas ({membresias.length})</Text>
      <Link href={{ pathname: '/membresias/nuevo', params: { socioId: String(socio.id) } }} asChild>
        <Pressable style={styles.accionNueva} accessibilityRole="link">
          <Text style={styles.accionTexto}>+ Nueva membresia para este socio</Text>
        </Pressable>
      </Link>
      {membresias.length === 0 ? (
        <EmptyState mensaje="Este socio aun no tiene membresias en los datos de demostracion." />
      ) : (
        membresias.map((m) => (
          <MembresiaNavegable key={m.id} membresia={m} nombreSocio={socio.nombre} />
        ))
      )}
      <Text style={styles.pie}>Un socio puede tener cero, una o varias membresias.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 18, paddingBottom: 40 },
  etiqueta: { color: PALETTE.acento, fontWeight: '800', marginTop: 6 },
  titulo: { marginTop: 6, fontSize: 25, color: PALETTE.principal, fontWeight: '800' },
  dato: { marginTop: 9, color: PALETTE.secundario, lineHeight: 22 },
  subtitulo: { fontSize: 18, fontWeight: '800', marginTop: 25, marginBottom: 14, color: PALETTE.principal },
  pie: { color: PALETTE.secundario, textAlign: 'center', marginTop: 13 },
  accion: { marginTop: 16, backgroundColor: PALETTE.acentoClaro, padding: 17, borderRadius: 12 },
  peligro: { marginTop: 10, borderWidth: 1, borderColor: PALETTE.error, padding: 16, borderRadius: 12 },
  peligroTexto: { color: PALETTE.error, fontWeight: '800', textAlign: 'center' },
  accionNueva: { marginBottom: 14, backgroundColor: PALETTE.acentoClaro, padding: 17, borderRadius: 12 },
  accionTexto: { color: PALETTE.principal, fontWeight: '700', textAlign: 'center' },
});

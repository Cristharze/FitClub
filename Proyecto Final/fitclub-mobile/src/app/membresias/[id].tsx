import { Link, useLocalSearchParams } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { EmptyState } from '../../components/EmptyState';
import { ReturnButton } from '../../components/ReturnButton';
import { PLANES } from '../../data/demoData';
import { nombreDePlan, sePuedeModificar } from '../../domain/membresias';
import { useFitClub } from '../../state/FitClubContext';
import { PALETTE } from '../../theme/palette';
import { leerIdPositivo } from '../../utils/routeParams';

/** Ruta /membresias/101, /membresias/102, etc. */
export default function DetalleMembresiaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { socios, membresias, dispatch } = useFitClub();
  const membresiaId = leerIdPositivo(id);
  const membresia = membresias.find((m) => m.id === membresiaId);

  if (!membresia) {
    return (
      <View style={styles.contenido}>
        <EmptyState mensaje="No se encontro la membresia solicitada o su ID no es valido." />
        <Link href="/membresias" asChild>
          <Pressable style={styles.accion} accessibilityRole="link">
            <Text style={styles.accionTexto}>Ir a la lista de membresias</Text>
          </Pressable>
        </Link>
      </View>
    );
  }

  const socio = socios.find((s) => s.id === membresia.socioId);

  function confirmarCancelacion(membresiaId: number) {
    Alert.alert('Cancelar membresia', 'La membresia quedara como CANCELADA y no se podra modificar.', [
      { text: 'Volver', style: 'cancel' },
      {
        text: 'Cancelar membresia',
        style: 'destructive',
        onPress: () => dispatch({ type: 'MEMBRESIA_CANCELAR', id: membresiaId }),
      },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={styles.contenido}>
      <ReturnButton destinoSiNoHayHistorial="/membresias" />
      <Text style={styles.etiqueta}>MEMBRESIA N. {membresia.id}</Text>
      <Text style={styles.titulo}>Plan {nombreDePlan(membresia.planId, PLANES)}</Text>
      <Text style={styles.dato}>Estado: {membresia.estado}</Text>
      <Text style={styles.dato}>Inicio: {membresia.fechaInicio}</Text>
      <Text style={styles.dato}>Fin: {membresia.fechaFin}</Text>
      {sePuedeModificar(membresia) ? (
        <>
          <Link href={{ pathname: '/membresias/editar/[id]', params: { id: String(membresia.id) } }} asChild>
            <Pressable style={styles.accion} accessibilityRole="link">
              <Text style={styles.accionTexto}>Editar membresia</Text>
            </Pressable>
          </Link>
          <Pressable
            style={styles.peligro}
            accessibilityRole="button"
            onPress={() => confirmarCancelacion(membresia.id)}
          >
            <Text style={styles.peligroTexto}>Cancelar membresia</Text>
          </Pressable>
        </>
      ) : (
        <Text style={styles.dato}>Una membresia {membresia.estado} ya no se puede modificar.</Text>
      )}
      <Text style={styles.subtitulo}>Socio titular</Text>
      <Text style={styles.dato}>{socio?.nombre ?? 'Socio no encontrado'}</Text>
      {socio ? (
        <Link
          href={{ pathname: '/socios/[id]', params: { id: String(socio.id) } }}
          asChild
        >
          <Pressable style={styles.accion} accessibilityRole="link">
            <Text style={styles.accionTexto}>Ver ficha del socio {'>'}</Text>
          </Pressable>
        </Link>
      ) : (
        <EmptyState mensaje="Esta membresia no tiene un socio valido en los datos locales." />
      )}
      <Text style={styles.pie}>Se navega con identificadores, no copiando objetos completos.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 18, paddingBottom: 40 },
  etiqueta: { color: PALETTE.acento, fontWeight: '800', marginTop: 6 },
  titulo: { marginTop: 8, fontSize: 28, color: PALETTE.principal, fontWeight: '800' },
  subtitulo: { fontSize: 18, fontWeight: '800', marginTop: 24, color: PALETTE.principal },
  dato: { marginTop: 10, color: PALETTE.secundario, lineHeight: 23 },
  accion: { marginTop: 17, backgroundColor: PALETTE.acentoClaro, padding: 17, borderRadius: 13 },
  peligro: { marginTop: 10, borderWidth: 1, borderColor: PALETTE.error, padding: 16, borderRadius: 13 },
  peligroTexto: { color: PALETTE.error, fontWeight: '800', textAlign: 'center' },
  accionTexto: { color: PALETTE.principal, fontWeight: '700', textAlign: 'center' },
  pie: { marginTop: 22, textAlign: 'center', lineHeight: 20, color: PALETTE.secundario },
});

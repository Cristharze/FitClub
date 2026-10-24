import { Link, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { EmptyState } from '../../components/EmptyState';
import { MembresiaNavegable } from '../../components/MembresiaNavegable';
import { ReturnButton } from '../../components/ReturnButton';
import { MEMBRESIAS, SOCIOS } from '../../data/demoData';
import { PALETTE } from '../../theme/palette';
import { leerIdPositivo } from '../../utils/routeParams';

/** Ruta /socios/1, /socios/2, etc. */
export default function DetalleSocioScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const socioId = leerIdPositivo(id);
  const socio = SOCIOS.find((s) => s.id === socioId);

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
  const membresias = MEMBRESIAS.filter((m) => m.socioId === socio.id);

  return (
    <ScrollView contentContainerStyle={styles.contenido}>
      <ReturnButton destinoSiNoHayHistorial="/socios" />
      <Text style={styles.etiqueta}>SOCIO N. {socio.id}</Text>
      <Text style={styles.titulo}>{socio.nombre}</Text>
      <Text style={styles.dato}>Correo: {socio.email}</Text>
      <Text style={styles.subtitulo}>Membresias asociadas ({membresias.length})</Text>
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
  accionTexto: { color: PALETTE.principal, fontWeight: '700', textAlign: 'center' },
});

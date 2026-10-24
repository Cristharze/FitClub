import { FlatList, StyleSheet, Text, View } from 'react-native';
import { MembresiaNavegable } from '../../components/MembresiaNavegable';
import { MEMBRESIAS, SOCIOS } from '../../data/demoData';
import { PALETTE } from '../../theme/palette';

/** Ruta /membresias : catalogo local de membresias. */
export default function MembresiasScreen() {
  return (
    <FlatList
      data={MEMBRESIAS}
      keyExtractor={(membresia) => String(membresia.id)}
      contentContainerStyle={styles.contenido}
      ListHeaderComponent={
        <View style={styles.encabezado}>
          <Text style={styles.titulo}>Todas las membresias</Text>
          <Text style={styles.ayuda}>Toca una tarjeta para consultar su detalle.</Text>
        </View>
      }
      renderItem={({ item }) => {
        const propietario = SOCIOS.find((s) => s.id === item.socioId);
        return (
          <MembresiaNavegable
            membresia={item}
            nombreSocio={propietario?.nombre ?? 'Socio no encontrado'}
          />
        );
      }}
      ListFooterComponent={
        <Text style={styles.pie}>Membresias locales de demostracion.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  contenido: { padding: 18, paddingBottom: 35 },
  encabezado: { marginBottom: 14 },
  titulo: { fontSize: 23, fontWeight: '800', color: PALETTE.principal },
  ayuda: { marginTop: 10, color: PALETTE.secundario, lineHeight: 21 },
  pie: { color: PALETTE.acento, textAlign: 'center', marginTop: 10 },
});

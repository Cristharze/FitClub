import { StyleSheet } from 'react-native';
import { PALETTE } from './palette';

/** Estilos compartidos por las pantallas del area protegida. */
export const ESTILOS = StyleSheet.create({
  contenido: { padding: 18, paddingBottom: 45 },
  titulo: { fontSize: 23, fontWeight: '800', color: PALETTE.principal, marginBottom: 6 },
  subtitulo: { fontSize: 18, fontWeight: '800', color: PALETTE.principal, marginTop: 24, marginBottom: 12 },
  dato: { marginTop: 8, color: PALETTE.secundario, lineHeight: 22 },
  boton: { marginTop: 8, marginBottom: 12, padding: 16, borderRadius: 12, backgroundColor: PALETTE.acento },
  botonTexto: { textAlign: 'center', fontWeight: '800', color: PALETTE.sobreAcento },
  botonSuave: { marginTop: 12, marginBottom: 4, padding: 16, borderRadius: 12, backgroundColor: PALETTE.acentoClaro },
  botonSuaveTexto: { textAlign: 'center', fontWeight: '700', color: PALETTE.principal },
  peligro: { marginTop: 12, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: PALETTE.error },
  peligroTexto: { textAlign: 'center', fontWeight: '800', color: PALETTE.error },
  tarjeta: {
    padding: 16, marginBottom: 10, borderRadius: 14, borderWidth: 1,
    borderColor: PALETTE.borde, backgroundColor: PALETTE.superficie,
  },
  tarjetaTitulo: { fontSize: 17, fontWeight: '800', color: PALETTE.principal },
});

import { Link } from 'expo-router';
import { Pressable } from 'react-native';
import type { Membresia } from '../models/fitclub';
import { MembresiaCard } from './MembresiaCard';

type Props = { membresia: Membresia; nombreSocio: string };

export function MembresiaNavegable({ membresia, nombreSocio }: Props) {
  return (
    <Link
      href={{ pathname: '/membresias/[id]', params: { id: String(membresia.id) } }}
      asChild
    >
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`Ver detalle de la membresia ${membresia.id}`}
      >
        <MembresiaCard membresia={membresia} nombreSocio={nombreSocio} />
      </Pressable>
    </Link>
  );
}

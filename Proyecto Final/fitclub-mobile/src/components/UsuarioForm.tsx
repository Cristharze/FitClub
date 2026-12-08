import { useState } from 'react';
import { Text } from 'react-native';
import {
  cambiarRol, ROLES, USUARIO_VACIO, validarUsuario,
  type UsuarioFormValue, type UsuarioFormErrores,
} from '../domain/usuarios';
import type { Socio } from '../models/fitclub';
import type { Instructor } from '../models/usuario';
import { ESTILOS } from '../theme/estilos';
import { CampoTexto } from './CampoTexto';
import { ContenedorFormulario } from './ContenedorFormulario';
import { SelectorOpciones } from './SelectorOpciones';

type Props = {
  socios: readonly Socio[];
  instructores: readonly Instructor[];
  valorInicial?: UsuarioFormValue;
  editando?: boolean;
  enviando: boolean;
  alGuardar: (valor: UsuarioFormValue) => void;
};

export function UsuarioForm({
  socios, instructores, valorInicial = USUARIO_VACIO,
  editando = false, enviando, alGuardar,
}: Props) {
  const [form, setForm] = useState<UsuarioFormValue>(valorInicial);
  const [errores, setErrores] = useState<UsuarioFormErrores>({});

  function cambiar<K extends keyof UsuarioFormValue>(campo: K, valor: UsuarioFormValue[K]) {
    setForm((actual) => ({ ...actual, [campo]: valor }));
    setErrores((actuales) => ({ ...actuales, [campo]: undefined }));
  }

  function enviar() {
    if (enviando) return;
    const encontrados = validarUsuario(
      form, socios.map((s) => s.id), instructores.map((i) => i.id), editando,
    );
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;
    alGuardar(form);
  }

  return (
    <ContenedorFormulario textoBoton={enviando ? 'Guardando...' : 'Guardar'} alEnviar={enviar}>
      <CampoTexto
        etiqueta="Nombre completo"
        value={form.nombre}
        onChangeText={(v) => cambiar('nombre', v)}
        error={errores.nombre}
        autoCapitalize="words"
      />
      <CampoTexto
        etiqueta="Correo de acceso"
        value={form.email}
        onChangeText={(v) => cambiar('email', v)}
        error={errores.email}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <CampoTexto
        etiqueta={editando ? 'Nueva contraseña (opcional)' : 'Contraseña'}
        value={form.password}
        onChangeText={(v) => cambiar('password', v)}
        error={errores.password}
        secureTextEntry
        autoCapitalize="none"
      />
      <Text style={ESTILOS.dato}>
        {editando ? 'Deja la contraseña vacia para conservarla.' : 'Minimo 8 caracteres.'}
      </Text>
      <SelectorOpciones
        etiqueta="Rol"
        opciones={ROLES.map((rol, id) => ({ id, texto: rol }))}
        elegido={ROLES.indexOf(form.rol)}
        alElegir={(id) => {
          const rol = ROLES[id];
          if (!rol) return;
          setForm((actual) => cambiarRol(actual, rol));
          setErrores({});
        }}
        error={errores.rol}
      />
      {form.rol === 'SOCIO' && (
        <SelectorOpciones
          etiqueta="Socio existente"
          opciones={socios.map((s) => ({ id: s.id, texto: `${s.nombre} - ${s.email}` }))}
          elegido={form.socioId}
          alElegir={(id) => cambiar('socioId', id)}
          error={errores.socioId}
        />
      )}
      {form.rol === 'INSTRUCTOR' && (
        <SelectorOpciones
          etiqueta="Instructor existente"
          opciones={instructores.map((i) => ({ id: i.id, texto: `${i.nombre} - ${i.email}` }))}
          elegido={form.instructorId}
          alElegir={(id) => cambiar('instructorId', id)}
          error={errores.instructorId}
        />
      )}
      {editando && (
        <SelectorOpciones
          etiqueta="Estado de la cuenta"
          opciones={[{ id: 1, texto: 'Activo' }, { id: 0, texto: 'Inactivo' }]}
          elegido={form.activo ? 1 : 0}
          alElegir={(id) => cambiar('activo', id === 1)}
        />
      )}
    </ContenedorFormulario>
  );
}

import { useState } from 'react';
import {
  normalizarSocio,
  validarSocio,
  type SocioFormErrores,
  type SocioFormValue,
} from '../domain/validaciones';
import { CampoTexto } from './CampoTexto';
import { ContenedorFormulario } from './ContenedorFormulario';

const VACIO: SocioFormValue = { nombre: '', email: '', telefono: '' };

type Props = {
  valorInicial?: SocioFormValue;
  textoBoton?: string;
  alGuardar: (valor: SocioFormValue) => void;
};

/** Formulario controlado: el padre decide que hacer con los datos validos. */
export function SocioForm({ valorInicial = VACIO, textoBoton = 'Revisar datos', alGuardar }: Props) {
  const [form, setForm] = useState<SocioFormValue>(valorInicial);
  const [errores, setErrores] = useState<SocioFormErrores>({});

  function cambiar(campo: keyof SocioFormValue, valor: string) {
    setForm((actual) => ({ ...actual, [campo]: valor }));
    setErrores((actuales) => ({ ...actuales, [campo]: undefined }));
  }

  function enviar() {
    const encontrados = validarSocio(form);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;
    alGuardar(normalizarSocio(form));
  }

  return (
    <ContenedorFormulario textoBoton={textoBoton} alEnviar={enviar}>
      <CampoTexto
        etiqueta="Nombre completo"
        placeholder="Ana Rojas"
        value={form.nombre}
        onChangeText={(v) => cambiar('nombre', v)}
        maxLength={255}
        autoCapitalize="words"
        error={errores.nombre}
      />
      <CampoTexto
        etiqueta="Correo"
        placeholder="ana@ejemplo.test"
        value={form.email}
        onChangeText={(v) => cambiar('email', v)}
        maxLength={255}
        keyboardType="email-address"
        autoCapitalize="none"
        error={errores.email}
      />
      <CampoTexto
        etiqueta="Telefono"
        placeholder="70012345"
        value={form.telefono}
        onChangeText={(v) => cambiar('telefono', v)}
        keyboardType="number-pad"
        error={errores.telefono}
      />
    </ContenedorFormulario>
  );
}

import { useState } from 'react';
import {
  validarMembresia,
  type MembresiaFormErrores,
  type MembresiaFormValue,
} from '../domain/validaciones';
import type { Plan, Socio } from '../models/fitclub';
import { CampoTexto } from './CampoTexto';
import { ContenedorFormulario } from './ContenedorFormulario';
import { SelectorOpciones } from './SelectorOpciones';

const VACIO: MembresiaFormValue = { socioId: null, planId: null, fechaInicio: '' };

type Props = {
  socios: readonly Socio[];
  planes: readonly Plan[];
  valorInicial?: MembresiaFormValue;
  textoBoton?: string;
  alGuardar: (valor: MembresiaFormValue) => void;
};

/** La fecha de fin y el estado no se piden: los calcula el backend. */
export function MembresiaForm({
  socios,
  planes,
  valorInicial = VACIO,
  textoBoton = 'Revisar datos',
  alGuardar,
}: Props) {
  const [form, setForm] = useState<MembresiaFormValue>(valorInicial);
  const [errores, setErrores] = useState<MembresiaFormErrores>({});

  function cambiar<K extends keyof MembresiaFormValue>(campo: K, valor: MembresiaFormValue[K]) {
    setForm((actual) => ({ ...actual, [campo]: valor }));
    setErrores((actuales) => ({ ...actuales, [campo]: undefined }));
  }

  function enviar() {
    const encontrados = validarMembresia(
      form,
      socios.map((s) => s.id),
      planes.map((p) => p.id),
    );
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) return;
    alGuardar({ ...form, fechaInicio: form.fechaInicio.trim() });
  }

  return (
    <ContenedorFormulario textoBoton={textoBoton} alEnviar={enviar}>
      <SelectorOpciones
        etiqueta="Socio titular"
        opciones={socios.map((s) => ({ id: s.id, texto: s.nombre }))}
        elegido={form.socioId}
        alElegir={(id) => cambiar('socioId', id)}
        error={errores.socioId}
      />
      <SelectorOpciones
        etiqueta="Plan"
        opciones={planes.map((p) => ({ id: p.id, texto: `${p.nombre} (${p.duracionDias} dias)` }))}
        elegido={form.planId}
        alElegir={(id) => cambiar('planId', id)}
        error={errores.planId}
      />
      <CampoTexto
        etiqueta="Fecha de inicio"
        placeholder="2026-12-01"
        value={form.fechaInicio}
        onChangeText={(v) => cambiar('fechaInicio', v)}
        maxLength={10}
        error={errores.fechaInicio}
      />
    </ContenedorFormulario>
  );
}

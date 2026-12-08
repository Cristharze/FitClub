# FitClub V3 — módulo Usuarios

## Actualizar la copia que ya funciona

Detén Expo con Ctrl+C. Extrae el ZIP de actualización **en la carpeta que contiene
package.json**, aceptando reemplazar los tres archivos existentes. Conserva
node_modules, package.json, package-lock.json y la configuración Expo/EAS de tu PC.
No hay dependencias nuevas. El ZIP completo se incluye como alternativa para una
instalación desde cero; conserva el lockfile original de V3, no el corregido en tu PC.

```powershell
npm.cmd run typecheck
npm.cmd test
npx.cmd expo-doctor
npx.cmd expo start --clear
```

Pulsa `a` para probar en Android. Se esperan 43 pruebas Vitest (34 anteriores y 9 nuevas).

## Crear una cuenta de socio

1. Inicia sesión como administrador, entra en Socios y crea un socio si no existe.
2. Vuelve a Datos del servidor → Usuarios. Busca primero si el socio ya tiene cuenta.
3. Si no existe, pulsa + Nuevo usuario. Escribe nombre, correo de acceso y una
   contraseña de al menos 8 caracteres. Selecciona SOCIO y el socio correspondiente.
4. Guarda. Si ya existe una cuenta asociada o el correo está duplicado, el servidor
   rechaza la creación; edita la cuenta existente en lugar de crear otra.
5. Cierra sesión, entra con la cuenta creada y comprueba Mis membresias y Mis reservas.

Para una cuenta existente: Usuarios → detalle → Editar / Cambiar contraseña.
Si dejas la contraseña vacía, se conserva la anterior; si escribes otra, se cambia.
La opción Activo/Inactivo permite reactivar una cuenta. DELETE desactiva, no borra
el registro. La aplicación no muestra contraseñas anteriores. El administrador
no puede editar ni desactivar su propia cuenta desde este módulo para evitar bloquear
su acceso por accidente. Esta limitación es visual, no una nueva regla del backend.
Cambiar una contraseña no implica necesariamente invalidar todos los JWT ya emitidos.
Para INSTRUCTOR debe existir un instructor en el backend; no se añadió su CRUD móvil.

## Archivos para estudiar

- `src/app/remoto/usuarios/index.tsx`: lista.
- `src/app/remoto/usuarios/nuevo.tsx`: POST.
- `src/app/remoto/usuarios/[id].tsx`: detalle y confirmación de desactivación.
- `src/app/remoto/usuarios/editar/[id].tsx`: PUT y cambio de contraseña.
- `src/components/UsuarioForm.tsx`: formulario controlado y selectores.
- `src/domain/usuarios.ts`: validación y datos que se envían al backend.
- `src/models/usuario.ts`: contratos de creación, actualización y lectura.
- `src/infra/http/usuariosApi.ts`: solicitudes HTTP.
- `src/infra/http/instructoresApi.ts`: consulta paginada para elegir un instructor.
- `src/domain/permisos.ts`: solo ADMINISTRADOR puede abrir Usuarios.

No se modificó el backend ni la estructura del CRUD de Socios/Membresías. No se cambió
la configuración IP, el dashboard, el tema, las dependencias ni los hooks anteriores.

## Verificación

Se contrastaron los contratos con Backend(10).zip. Se comprobaron sintaxis TypeScript
e imports relativos de 94 archivos, tipos del nuevo dominio/modelos y permisos con
TypeScript estricto, y 43 casos con Node y aserciones equivalentes a Vitest.
No se ejecutó Vitest real, Expo Doctor ni la app Android en este entorno, por falta
de las dependencias del proyecto y del dispositivo/backend en ejecución. El usuario
ya verificó las 34 pruebas y Expo Doctor en la versión anterior; debe repetirlas con
la actualización. Probar creación, edición, desactivación, reactivación, login y
restricción de Usuarios para RECEPCION, SOCIO e INSTRUCTOR antes de compilar APK.

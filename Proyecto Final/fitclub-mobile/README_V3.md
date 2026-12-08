# FitClub Mobile V3

Versión de estudio basada en `fitclub-mobile(1).zip`. Conserva las pantallas,
formularios, rutas, servicios y pruebas del compañero. Usa el backend de
`Backend(10).zip` sin cambios. No contiene una APK compilada.

## 1. Instalar y comprobar (Windows)

Abre esta carpeta en WebStorm. Ejecuta en su terminal PowerShell:

```powershell
npm.cmd ci
npx.cmd expo install --fix
npm.cmd run typecheck
npm.cmd test
npx.cmd expo-doctor
```

`npm ci` recupera las versiones del lockfile original. `expo install --fix`
alinea las dependencias con el SDK si es necesario; puede modificar el lockfile.
La URL por defecto es la del emulador, así que no hace falta crear un `.env`.
Enciende el backend y el emulador Pixel 7:

```powershell
npx.cmd expo start --clear
```

Pulsa `a` para abrir en Android. Prueba antes de compilar.

## 2. Configurar servidor desde Android

Inicio o login → Configurar servidor / Diagnóstico API.
- Emulador: pulsa Usar dirección del emulador y Guardar dirección.
- Celular/tablet: con `ipconfig` identifica la IPv4 de la PC que ejecuta
  Spring Boot; escribe, por ejemplo, `192.168.1.11` y guarda.
  El valor se normaliza a `http://192.168.1.11:8080/api`.
- También se admite una URL HTTP(S) completa con puerto y `/api`.
- Pulsa Probar GET /health para comprobar la conexión. Los dispositivos físicos
  deben estar en la misma red que la PC; el firewall debe permitir el puerto 8080.
- La dirección se guarda en SecureStore. Si cambia, se cierra la sesión y se
  debe iniciar sesión en el nuevo servidor. No se necesita recompilar para cambiarla.
- HTTP local es solo para laboratorio; HTTPS es necesario en producción.

## 3. Organización para la defensa

El punto de entrada es `expo-router/entry` en `package.json`.
`src/app/_layout.tsx` crea la pila de rutas y los proveedores.
`App.tsx` e `index.ts` de la plantilla original se conservan, pero no son el
punto de entrada de Expo Router.

| Carpeta/archivo | Función |
|---|---|
| `src/app/index.tsx` | Inicio y dashboard de demostración |
| `src/app/socios/` | CRUD local: index, nuevo, detalle [id], editar/[id] |
| `src/app/membresias/` | CRUD local de la entidad dependiente |
| `src/app/remoto/socios/` | CRUD de socios con PostgreSQL |
| `src/app/remoto/membresias/` | CRUD de membresías con PostgreSQL |
| `src/components/SocioForm.tsx` | Formulario de socios |
| `src/components/MembresiaForm.tsx` | Formulario de membresías |
| `src/state/FitClubContext.tsx`, `fitclubReducer.ts` | Estado compartido local |
| `src/hooks/useFitClubStats.ts` | Contadores derivados del dashboard local |
| `src/hooks/useCarga.ts`, `useEnvio.ts` | Consultas, envíos y errores |
| `src/infra/http/sociosApi.ts`, `membresiasApi.ts` | Operaciones HTTP |
| `src/infra/http/apiClient.ts` | URL, fetch, token y respuesta HTTP |
| `src/infra/http/serverConfig.ts` | Lectura y guardado de la URL |
| `src/app/diagnostico.tsx` | Configuración y prueba de salud |
| `src/state/AuthContext.tsx` | Inicio, recuperación y cierre de sesión |
| `src/security/tokenStorage.ts` | JWT y perfil en SecureStore |
| `src/domain/permisos.ts` | Reglas sencillas de acceso visual |
| `src/app/remoto/_layout.tsx` | Protección de rutas |
| `src/app/remoto/index.tsx` | Menú privado según rol |
| `src/app/remoto/fotos.tsx` | Cámara, galería y envío de foto |
| `src/offline/cache.ts` | SQLite y sincronización |

No hay ResourceScreen, RecordForm ni rutas genéricas por módulo. El dashboard
local se mantiene con sus contadores derivados de los datos ficticios. No se
agregó un dashboard remoto ni un CRUD para todos los módulos del gimnasio.

## 4. Roles

- ADMINISTRADOR: socios, membresías, sincronización y fotos; puede eliminar
  socios y cancelar membresías mediante DELETE.
- RECEPCION: los mismos módulos, sin los botones DELETE.
- SOCIO: consultas de sus membresías y reservas mediante endpoints `/mias`.
- INSTRUCTOR: consulta de sus horarios por fecha mediante `/horarios/mios`.

Las tres pantallas propias son de consulta. No implementan nuevos CRUD de
reservas, horarios o asistencias. La seguridad efectiva sigue en Spring Security.
La caché SQLite se aísla por sesión. Cerrar sesión o cambiar de servidor hace
inaccesible la copia anterior en la interfaz; sus archivos SQLite pueden seguir
en el almacenamiento privado de la app. Sincroniza pendientes antes de salir.
Con una sesión guardada y sin red se conserva la identidad anterior para el
modo offline; no equivale a validar el JWT en el servidor. Al recuperar conexión,
las peticiones remotas se autorizan en el backend. No hay renovación de token.

## 5. Verificaciones de la entrega

Se conservaron 24 casos de prueba y se agregaron 10 sobre URL y permisos.
Se ejecutaron los 34 casos puros con Node y aserciones equivalentes a las de
Vitest (34 aprobados); no se ejecutó Vitest real porque las dependencias no
estaban disponibles en la caché del entorno. Se verificaron sintaxis e imports
relativos de 84 archivos TS/TSX y el typecheck de los nuevos módulos puros.
Faltan typecheck completo, Vitest, Expo Doctor y pruebas Android/HTTP reales
con las cuentas del backend. Ver `CONTROL_QA.md`.

## 6. APK nueva

V3 tiene identificador `com.fitclub.mobilev3` y slug `fitclub-mobile-v3`.
Se retiró la vinculación al proyecto EAS de tu compañero para que puedas usar
tu cuenta. V3 se instala aparte de la APK anterior (V2) y de la de tu compañero.
Cuando todo funcione:

```powershell
npx.cmd eas-cli@latest whoami
npx.cmd eas-cli@latest init
npx.cmd eas-cli@latest build --platform android --profile preview
```

Si hace falta, inicia sesión con `npx.cmd eas-cli@latest login`.
Crea el nuevo proyecto V3 en tu propia cuenta; usa las credenciales Android
que correspondan a V3. El perfil preview produce APK. No elimines V2 hasta
haber comprobado la nueva APK en tu dispositivo.

## Actualización: Usuarios

Ver `ACTUALIZACION_USUARIOS.md` para los cambios, instrucciones y pruebas. El módulo
es exclusivo de ADMINISTRADOR y reutiliza los componentes y servicios de V3.

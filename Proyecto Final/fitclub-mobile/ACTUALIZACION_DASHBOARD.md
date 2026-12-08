# FitClub V3 — dashboard del administrador

El dashboard local de inicio conserva sus datos de prueba y no cambia. El nuevo
resumen de administración se muestra en `/remoto` solo con rol ADMINISTRADOR.

- `src/components/DashboardAdmin.tsx`: consulta los socios y las membresías
  con los servicios existentes, calcula los cuatro indicadores y muestra carga,
  errores, reintento y actualización manual.
- `src/app/remoto/index.tsx`: muestra el componente solo al administrador.

`useCarga` vuelve a consultar al recuperar el foco. `sociosApi.listar()` recorre
las páginas del backend; `membresiasApi.listar()` trae la lista de membresías.
El total de membresías incluye todos los estados. El indicador de activas cuenta
las que tienen estado ACTIVA según la API; socios sin membresías cuenta los que
no tienen ninguna registrada (una membresía cancelada también cuenta como registrada).

No hay cambios de backend, dependencias, rutas ni identidad de la APK.

## Instalación y verificación

El ZIP completo mantiene package.json y package-lock.json originales de V3,
no los que se actualizaron en tu PC. Para conservar estos últimos, usa el ZIP
pequeño de actualización de dashboard en tu proyecto V3 con Usuarios.
Para una copia nueva del ZIP completo, ejecuta:

```powershell
npm.cmd ci
npx.cmd expo install --fix
npm.cmd audit fix
npm.cmd run typecheck
npm.cmd test
npx.cmd expo-doctor
npx.cmd expo start --clear
```

No uses `npm audit fix --force` para evitar cambiar el SDK de Expo. En Android,
entra como administrador, comprueba los totales con el servidor y crea un socio
real de prueba. Al regresar al área protegida, los indicadores deben cambiar.
Cierra sesión y entra como socio para confirmar que no se muestra el resumen.

En el entorno de preparación se comprobó la sintaxis y los imports relativos,
los 43 casos anteriores mediante aserciones equivalentes en Node y el nuevo
componente con servicios simulados. No se ejecutó Vitest real, el typecheck
completo ni la APK en este entorno.

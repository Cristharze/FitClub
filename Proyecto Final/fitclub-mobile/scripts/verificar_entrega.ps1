# Ejecutar desde la carpeta de la app movil.
$ErrorActionPreference = 'Stop'
Write-Host 'Paso 1: dependencias' -ForegroundColor Cyan
npm ls --depth=0
Write-Host 'Paso 2: tipos' -ForegroundColor Cyan
npm run typecheck
if ($LASTEXITCODE -ne 0) { throw 'TypeScript no aprobo' }
Write-Host 'Paso 3: pruebas' -ForegroundColor Cyan
npm test
if ($LASTEXITCODE -ne 0) { throw 'Las pruebas no aprobaron' }
Write-Host 'Paso 4: Expo Doctor' -ForegroundColor Cyan
npx expo-doctor
Write-Host 'Falta probar a mano el APK y el backend.' -ForegroundColor Yellow

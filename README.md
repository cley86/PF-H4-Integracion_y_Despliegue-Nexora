# Nexora — Hito 4: integración y despliegue

Proyecto integrado a partir de los ZIP originales de los hitos 2 y 3. No se han creado servicios cloud ni se ha publicado una URL. Los nombres de servicios son sugeridos y deben sustituirse por las URLs asignadas.

## 1. Preparación local
Node 22, npm y PostgreSQL. Crear una base vacía `nexora` y otra `nexora_test` exclusivamente para pruebas. En backend copiar `.env.example` a `.env`, configurar URLs y generar JWT_SECRET con `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. No publicar el archivo `.env`.

En backend: `npm ci`, `npm run db:init`, `npm test`, `npm run dev`. En frontend: copiar `.env.example` a `.env`, `npm ci`, `npm run dev`. Registrar un usuario real desde la interfaz. El frontend local usa API real por defecto. `VITE_USE_MOCK=true` solo habilita mock en desarrollo. Los tokens permanecen en memoria; al recargar se debe iniciar sesión nuevamente, pero los datos quedan en PostgreSQL. Para compilar se exige una URL HTTPS de API (el servidor de desarrollo acepta localhost HTTP).

## 2. GitHub
Crear un repositorio vacío (sin README inicial). Desde la carpeta raíz de este paquete:

```sh
git init
git add .
git commit -m "Hito 4: integración y despliegue"
git branch -M main
git remote add origin URL_DE_TU_REPOSITORIO
git push -u origin main
```
Comprobar que no se suben `.env`, contraseñas ni tokens. Versionar ambos archivos `package-lock.json` y usar `npm ci` para instalar las mismas dependencias en cada despliegue.

## 3. PostgreSQL en Render

El archivo `render.yaml` permite provisionar el backend y PostgreSQL juntos mediante **New → Blueprint**. Al crear el Blueprint, indica el origen HTTPS de Netlify en `CORS_ORIGINS`. Si aún no tienes el origen definitivo, actualiza esta variable en Render tras publicar Netlify. El Blueprint usa planes gratuitos y genera el secreto JWT. Revisa la vigencia de la base gratuita frente a tu fecha de evaluación. Si prefieres crear los servicios desde el panel, sigue la configuración manual de esta sección y la siguiente.

Dashboard > New > Postgres. Crear una base nueva y vacía (nombre sugerido nexora-db). Elegir región igual al backend y plan cuya retención cubra la evaluación. Copiar Internal Database URL para el backend; no publicar esa URL. El backend aplica el esquema original mediante migración transaccional al arrancar con AUTO_MIGRATE=true. Esta migración no borra datos; si existen tablas de una inicialización antigua sin registro de migración, detenerse y revisar el esquema antes de adoptar la versión. No ejecutar tests destructivos en producción.

## 4. Backend en Render
New > Web Service, conectar GitHub y seleccionar repositorio.

- Root Directory: `backend`
- Runtime: Node
- Build Command: `npm ci --omit=dev`
- Start Command: `npm start`
- Health Check Path: `/health`
- Environment: `NODE_VERSION=22`, `NODE_ENV=production`, `DATABASE_URL` (Internal Database URL), `JWT_SECRET` (aleatorio), `AUTO_MIGRATE=true`, `TRUST_PROXY=1` (para un proxy de confianza inmediatamente delante del servicio), `CORS_ORIGINS` (URL exacta de Netlify, sin slash final; actualizar al conocerla).
- Render asigna PORT automáticamente. No configurar TEST_DATABASE_URL en producción.

Comprobar logs de arranque y abrir `https://TU-BACKEND.onrender.com/health`. Esperar JSON `{"status":"ok","database":"connected"}`. Esta comprobación no sustituye pruebas CRUD.

## 5. Frontend en Netlify
Importar proyecto desde GitHub. El archivo netlify.toml en raíz define base `frontend`, build `npm run build`, publish `dist` relativo a base y regla SPA. En la UI confirmar los valores detectados. Añadir `VITE_API_URL=https://TU-BACKEND.onrender.com/api` y `VITE_USE_MOCK=false` antes de compilar. No añadir secretos al frontend. Desplegar, copiar URL real y actualizar CORS_ORIGINS en Render; volver a desplegar el backend. Si cambia VITE_API_URL, reconstruir frontend. Comprobar recarga directa de /login y /marketplace.

## 6. Validación en producción
Seguir EVIDENCIAS.md y verificar SQL con `backend/sql/verify.sql` mediante cliente PostgreSQL autorizado conectado a la instancia online. Si se requiere conexión externa, habilitar únicamente la IP necesaria y utilizar TLS conforme al proveedor. El Blueprint deshabilita el acceso externo inicialmente. Para verificar desde un cliente externo autorizado, habilita temporalmente la IP del cliente en el panel y retírala al terminar. No mostrar credenciales en capturas. El catálogo empieza vacío; crear publicaciones reales desde el frontend. La portada muestra ejemplos ilustrativos, no IDs ficticios. Para imagen de prueba se puede usar la URL HTTPS del propio frontend `/products/1.svg`.

## 7. Entrega
Entregar el enlace HTTPS del frontend real. Adjuntar evidencia si el docente lo permite. La consigna suma 10 y la rúbrica suma 9 por discrepancia en integración (4 vs 3); consultar al docente.

## Referencias oficiales
- https://render.com/docs/deploy-node-express-app
- https://render.com/docs/health-checks
- https://render.com/docs/deploys
- https://docs.netlify.com/build/configure-builds/file-based-configuration/

# Nexora — Hito 3: Desarrollo Backend
Proyecto individual (sujeto a autorización académica). Node.js 22, Express y PostgreSQL. API de 14 operaciones conforme a CONTRATO_HITO1.md.

## Instalación local
1. Instala Node.js 22 y PostgreSQL. En la terminal, descomprime el ZIP, entra en Nexora_Hito3 y ejecuta `npm install`. El proyecto fue inicializado con `npm init -y`; conserva package-lock.json cuando se genere.
2. Crea dos bases vacías desde psql o pgAdmin: `CREATE DATABASE nexora;` y `CREATE DATABASE nexora_test;` (cada sentencia por separado).
3. Copia `.env.example` a `.env`. Configura usuario, contraseña y puerto reales de PostgreSQL en ambas URL (codifica caracteres reservados de la contraseña). Genera un secreto con `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` y úsalo como JWT_SECRET. No subas .env a Git.
4. Ejecuta `npm run db:init` una sola vez sobre la base vacía. Crea cuatro tablas y nueve categorías del Hito 1.
5. Ejecuta `npm run dev` (o `npm start`). API: http://localhost:3000/api.
6. Registra un usuario con POST /api/users y luego POST /api/login. No hay usuarios precreados. Usa el token devuelto en Authorization: Bearer TOKEN.
7. Ejecuta `npm test`. IMPORTANTE: las pruebas eliminan y recrean las cuatro tablas de TEST_DATABASE_URL; utiliza una base exclusiva y desechable terminada en _test, nunca una base con datos importantes.

## Rúbrica
| Criterio | Puntos | Evidencia |
|---|---:|---|
| Proyecto npm | 1 | package.json; npm init ejecutado; npm install pendiente |
| pg | 3 | src/db.js, src/models.js, sql/schema.sql y respuestas de src/app.js |
| JWT | 2 | POST /login, bcrypt, firma y verificación en src/middleware.js, propiedad en src/app.js |
| CORS | 1 | src/app.js: middleware cors y lista de orígenes |
| Middlewares | 2 | src/middleware.js: auth, validate, next(); rutas públicas y privadas |
| Tests | 1 | tests/api.test.js: 9 casos Jest/Supertest con escenarios HTTP; ejecución pendiente |

## Thunder Client
Instala la extensión en VS Code. Usa GUI o importa thunder-collection_Nexora.json si tu edición admite importación. Ejecuta los pasos de THUNDER_CLIENT.md y guarda capturas reales, nunca tokens completos. La colección contiene todas las operaciones; reemplaza TOKEN_AQUI e ID de ejemplo por valores reales.

## Integración futura
En el frontend Hito 2 configura VITE_USE_MOCK=false y VITE_API_URL=http://localhost:3000/api; reinicia Vite. Registra una cuenta real. El token se elimina del cliente al cerrar sesión y expira en una hora. No se implementa revocación anticipada de JWT. No se aceptan imágenes locales del mock como URL de producto: usa HTTPS. CORS permite por defecto localhost:5173 y 127.0.0.1:5173; agrega otros orígenes explícitamente. No se ha probado la integración.

## Estado de validación
npm init y revisión sintáctica de JS realizados. npm registry inaccesible por DNS y PostgreSQL/psql no disponible en este entorno: instalación, consultas reales, servidor, Jest/Supertest y Thunder Client pendientes de ejecutar localmente. No se afirma que las pruebas hayan pasado. El contrato original se conserva; se agrega límite de 72 bytes de contraseña (bcrypt), descripción hasta 10000 caracteres, y los códigos de error conservan la estructura error/message. No se incluyen credenciales reales ni node_modules.

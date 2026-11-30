# Nexora — Hito 2 · Desarrollo Frontend

Marketplace académico individual de tecnología. React + Vite + Bootstrap. Autor: completar. Modalidad individual sujeta a autorización.

## Ejecutar
Requiere Node.js 22 y npm. Descomprimir, abrir terminal dentro de Nexora_Hito2:

```bash
npm install
npm run dev
```
Abrir la URL que indique Vite (habitualmente http://localhost:5173). Demo: `demo@example.com` / `Demo12345`. No introducir datos personales reales: la autenticación y las contraseñas de prueba existen únicamente en memoria y se reinician al recargar. No hay backend real.

## Evidencia de creación con npx (pendiente de ejecutar)
El entorno de generación no pudo acceder a npm. El código fue preparado manualmente. Para cumplir literalmente el criterio, crea un proyecto en otra carpeta con `npx create-vite@6.5.0 nexora-frontend --template react`, copia dentro los archivos de este ZIP (reemplaza package.json, index.html, vite.config.js y src; conserva public, tests y documentación), ejecuta `npm install` y guarda la evidencia de terminal. No ejecutes npx sobre una carpeta con código sin respaldo.

## Rúbrica
| Criterio | Puntos máximos | Evidencia |
|---|---:|---|
| npx y dependencias | 1 | package.json; ejecución local pendiente |
| Router | 3 | src/main.jsx: BrowserRouter, Routes, Route; UI.jsx: Link, NavLink, Navigate; Pages.jsx: useNavigate y useParams |
| Props y renderizado dinámico | 1 | UI.jsx: ProductCard, ProductGrid, Field; Pages.jsx: ProductForm; map con key |
| Hooks | 2 | useState, useEffect, useMemo, useCallback, useContext, useForm y useDetail |
| Context | 3 | MarketContext.jsx: Provider, usuario, publicaciones, favoritos, categorías y acciones consumidas por las vistas |

## Pruebas
`npm test` ejecuta pruebas del servicio simulado sin dependencias externas; pasó en Node 22. `npm run build` y pruebas visuales pendientes de instalar paquetes.

1. Abrir /profile sin sesión: redirección a login. Iniciar sesión: volver a perfil.
2. Registrar una cuenta ficticia, verificar contraseña coincidente e iniciar sesión.
3. Galería: buscar, filtrar por categoría, precio y condición, ordenar.
4. Ver detalle, marcar favorito y verificar contador y lista; quitarlo.
5. Crear publicación con URL HTTPS, editarla, eliminarla y verificar actualización global.
6. Intentar editar una publicación ajena por URL: debe rechazar.
7. Editar perfil y consentimiento; cerrar sesión; volver a ruta privada.
8. Comprobar anchos de 390, 768 y 1440 px y navegación con teclado.

## Integración futura
`src/services/api.js` implementa los 14 endpoints del contrato Hito 1. Por defecto usa mock. Copiar `.env.example` a `.env`, establecer VITE_USE_MOCK=false y VITE_API_URL a la URL real del backend (incluye /api). Reiniciar Vite. Axios agrega Bearer token en memoria. El listado se filtra localmente y la sesión se pierde al recargar; son decisiones para este hito. La implementación real no ha sido probada contra Express. Los SVG locales de los datos demo son una excepción al contrato HTTPS, no enviar esas rutas a un backend real. El mock no implementa seguridad real ni todas las validaciones de servidor. Las dependencias declaradas incluyen react-bootstrap y eslint previstas, aunque no se usan directamente en esta versión. Bootstrap se usa vía clases CSS. No se generó package-lock por falta de acceso al registro.

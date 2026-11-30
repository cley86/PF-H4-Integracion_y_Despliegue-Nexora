# Matriz de aceptación — Hito 4
Estado de todas las pruebas de producción: PENDIENTE. Consulta VALIDACION.txt para ver los resultados con PostgreSQL local. Registrar fecha, resultado y captura real, sin tokens ni secretos.

| Prueba | Resultado esperado | Evidencia |
|---|---|---|
| Frontend HTTPS | Home, CSS, JS, SVG y rutas directas cargan | Captura navegador y Network |
| Backend HTTPS | /health 200, conexión DB | Captura JSON y logs |
| PostgreSQL online | 4 tablas de negocio y 9 categorías | verify.sql |
| Registro | 201, usuario nuevo en DB | UI y SELECT users |
| Login inválido | 401 para contraseña incorrecta | UI y Network |
| Login válido | 200 y acceso a galería | UI, ocultar JWT |
| Acceso sin sesión | redirección login; API 401 sin token | UI y Network |
| Crear publicación | 201 y registro en posts | UI y SELECT posts |
| Búsqueda y filtros | resultados correctos | UI |
| Detalle | 200, precio y vendedor correctos | UI |
| Editar publicación | 200, cambia precio en PostgreSQL | UI y SELECT posts |
| Otro usuario | PUT/DELETE ajeno devuelve 403 | Thunder Client, ocultar token |
| Favorito | 201, fila en favorites y contador actualizado | UI y SELECT favorites |
| Quitar favorito | 204 y fila ausente | UI y SELECT favorites |
| Perfil | PATCH 200 y nombre/consentimiento persistentes | UI y SELECT users |
| Contacto | solo disponible con consentimiento | UI |
| Recargar/cerrar sesión | iniciar sesión nuevamente; datos siguen | UI y SQL |
| Segunda sesión/dispositivo | recuperar mismas publicaciones y favoritos | UI |
| Eliminar publicación | 204; fila y favoritos asociados desaparecen | UI y SQL |
| Responsive | sin desbordamiento a 390/768/1440 px | Capturas |
| CORS | origen real permitido y preflight correcto | Network |

## Secuencia para demostrar persistencia
Registrar cuenta A, crear publicación con título identificable, editar precio, guardar favorito. Ejecutar verify.sql y conservar captura. Cerrar sesión, recargar, volver a iniciar sesión y comprobar que se conserva el estado. Repetir desde otro navegador. Eliminar el favorito y publicación solamente después de tomar evidencias. No utilizar contraseñas reales ni mostrar JWT en capturas.

## Enlaces (rellenar después del despliegue)
Frontend: pendiente
Backend: pendiente
Repositorio: pendiente
Fecha de validación: pendiente

# Pruebas manuales Thunder Client
Base: http://localhost:3000/api. En cada solicitud privada agrega Authorization: Bearer TOKEN (copiado de login). Content-Type: application/json en solicitudes con cuerpo. Usa la colección adjunta o crea solicitudes manualmente.

1. POST /users con {"name":"Demo","email":"demo@example.com","password":"Demo12345"}: 201; repetir: 409; cuerpo vacío: 400.
2. POST /login con email y password anteriores: 200, copiar token; contraseña incorrecta de 8+ caracteres: 401.
3. GET /users/me sin token: 401; token correcto: 200; PATCH /users/me con {"contact_consent":true}: 200.
4. GET /categories: 200. POST /posts con {"title":"Laptop","description":"16 GB RAM","price":650,"category_id":1,"condition":"usado","image_url":"https://example.com/laptop.jpg"}: 201, copiar id; precio negativo: 400.
5. GET /posts y GET /posts/ID: 200; ID inexistente: 404. GET /users/me/posts: 200. PUT /posts/ID con cuerpo completo: 200; con token de otro usuario: 403.
6. POST /favorites con {"post_id":ID}: 201; repetir: 409; GET /favorites: 200; DELETE /favorites/ID: 204.
7. DELETE /posts/ID con token ajeno: 403, propio: 204; GET posterior: 404.
8. OPTIONS /posts con Origin: http://localhost:5173 y Access-Control-Request-Method: POST: 204 y Access-Control-Allow-Origin esperado.

Guarda capturas de los escenarios y la salida de npm test. Oculta tokens y contraseñas. No se han ejecutado estas pruebas aquí.

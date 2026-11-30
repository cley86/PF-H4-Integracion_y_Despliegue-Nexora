# Contrato API REST — Nexora

Base: `/api`. JSON UTF-8. Precios numéricos en USD. Fechas ISO 8601. Rutas privadas: `Authorization: Bearer <token>`. IDs enteros positivos. No se acepta user_id del cliente para operaciones propias. JWT con expiración propuesta de 1 hora; cierre de sesión elimina el token del cliente. Contraseña de al menos 8 caracteres. Confirmación de contraseña solo en frontend. URL HTTPS, título máximo 150, nombre máximo 100, correo máximo 150, precio positivo hasta 99999999.99 con dos decimales. PATCH acepta al menos un campo editable; PUT exige todos los campos del producto. Correo de contacto visible solo con consentimiento; de otro modo null.

Errores: 400 validación, 401 sesión/credenciales, 403 propiedad, 404 recurso, 409 correo/favorito duplicado, 429 límite de peticiones, 500 interno. Formato: `{"error":"VALIDATION_ERROR","message":"Datos inválidos"}`. No devolver hashes ni detalles internos. Eliminar favorito inexistente devuelve 204.

## POST /api/users — Registro

Acceso: público.

Request:
```json
{
  "name": "Usuario Demo",
  "email": "demo@example.com",
  "password": "Demo12345"
}
```

Response 201:
```json
{
  "id": 1,
  "name": "Usuario Demo",
  "email": "demo@example.com",
  "avatar_url": null,
  "contact_consent": false,
  "created_at": "2026-11-27T12:00:00Z"
}
```

## POST /api/login — Autenticación

Acceso: público.

Request:
```json
{
  "email": "demo@example.com",
  "password": "Demo12345"
}
```

Response 200:
```json
{
  "token": "JWT_DEMO",
  "user": {
    "id": 1,
    "name": "Usuario Demo",
    "email": "demo@example.com",
    "avatar_url": null,
    "contact_consent": false,
    "created_at": "2026-11-27T12:00:00Z"
  }
}
```

## GET /api/users/me — Mi perfil

Acceso: privado.

Request: sin body.

Response 200:
```json
{
  "id": 1,
  "name": "Usuario Demo",
  "email": "demo@example.com",
  "avatar_url": null,
  "contact_consent": false,
  "created_at": "2026-11-27T12:00:00Z"
}
```

## PATCH /api/users/me — Editar perfil

Acceso: privado.

Request:
```json
{
  "name": "Usuario Demo",
  "avatar_url": null,
  "contact_consent": true
}
```

Response 200:
```json
{
  "id": 1,
  "name": "Usuario Demo",
  "email": "demo@example.com",
  "avatar_url": null,
  "contact_consent": true,
  "created_at": "2026-11-27T12:00:00Z"
}
```

## GET /api/posts — Galería

Acceso: privado.

Query opcional: search (texto), category_id (entero), min_price/max_price (número, min ≤ max), condition (nuevo/usado), sort (recent/asc/desc; default recent).

Request: sin body.

Response 200:
```json
[
  {
    "id": 10,
    "user_id": 1,
    "title": "Laptop Pro 14",
    "description": "16 GB RAM, SSD 512 GB",
    "price": 650.0,
    "category_id": 1,
    "condition": "usado",
    "image_url": "https://example.com/laptop.jpg",
    "created_at": "2026-11-27T12:00:00Z"
  }
]
```

## GET /api/posts/{id} — Detalle

Acceso: privado.

Parámetro de ruta: `id` entero positivo.

Request: sin body.

Response 200:
```json
{
  "id": 10,
  "user_id": 1,
  "title": "Laptop Pro 14",
  "description": "16 GB RAM, SSD 512 GB",
  "price": 650.0,
  "category_id": 1,
  "condition": "usado",
  "image_url": "https://example.com/laptop.jpg",
  "created_at": "2026-11-27T12:00:00Z",
  "seller": {
    "id": 1,
    "name": "Usuario Demo",
    "contact_email": null
  }
}
```

## POST /api/posts — Crear publicación

Acceso: privado.

Request:
```json
{
  "title": "Laptop Pro 14",
  "description": "16 GB RAM, SSD 512 GB",
  "price": 650.0,
  "category_id": 1,
  "condition": "usado",
  "image_url": "https://example.com/laptop.jpg"
}
```

Response 201:
```json
{
  "id": 10,
  "user_id": 1,
  "title": "Laptop Pro 14",
  "description": "16 GB RAM, SSD 512 GB",
  "price": 650.0,
  "category_id": 1,
  "condition": "usado",
  "image_url": "https://example.com/laptop.jpg",
  "created_at": "2026-11-27T12:00:00Z"
}
```

## PUT /api/posts/{id} — Editar publicación propia

Acceso: privado.

Parámetro de ruta: `id` entero positivo.

Request:
```json
{
  "title": "Laptop Pro 14",
  "description": "16 GB RAM, SSD 512 GB",
  "price": 650.0,
  "category_id": 1,
  "condition": "usado",
  "image_url": "https://example.com/laptop.jpg"
}
```

Response 200:
```json
{
  "id": 10,
  "user_id": 1,
  "title": "Laptop Pro 14",
  "description": "16 GB RAM, SSD 512 GB",
  "price": 650.0,
  "category_id": 1,
  "condition": "usado",
  "image_url": "https://example.com/laptop.jpg",
  "created_at": "2026-11-27T12:00:00Z"
}
```

## DELETE /api/posts/{id} — Eliminar publicación propia

Acceso: privado.

Parámetro de ruta: `id` entero positivo.

Request: sin body.

Response 204: sin contenido.

## GET /api/users/me/posts — Mis publicaciones

Acceso: privado.

Request: sin body.

Response 200:
```json
[
  {
    "id": 10,
    "user_id": 1,
    "title": "Laptop Pro 14",
    "description": "16 GB RAM, SSD 512 GB",
    "price": 650.0,
    "category_id": 1,
    "condition": "usado",
    "image_url": "https://example.com/laptop.jpg",
    "created_at": "2026-11-27T12:00:00Z"
  }
]
```

## GET /api/categories — Categorías

Acceso: privado.

Request: sin body.

Response 200:
```json
[
  {
    "id": 1,
    "name": "Computación"
  }
]
```

## GET /api/favorites — Mis favoritos

Acceso: privado.

Request: sin body.

Response 200:
```json
[
  {
    "id": 10,
    "user_id": 1,
    "title": "Laptop Pro 14",
    "description": "16 GB RAM, SSD 512 GB",
    "price": 650.0,
    "category_id": 1,
    "condition": "usado",
    "image_url": "https://example.com/laptop.jpg",
    "created_at": "2026-11-27T12:00:00Z"
  }
]
```

## POST /api/favorites — Agregar favorito

Acceso: privado.

Request:
```json
{
  "post_id": 10
}
```

Response 201:
```json
{
  "id": 1,
  "user_id": 1,
  "post_id": 10,
  "created_at": "2026-11-27T12:00:00Z"
}
```

## DELETE /api/favorites/{postId} — Quitar favorito

Acceso: privado.

Parámetro de ruta: `postId` entero positivo.

Request: sin body.

Response 204: sin contenido.

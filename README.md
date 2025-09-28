# Reviews REST API

Una API REST completa para gestionar reseñas de usuarios usando Express.js y MongoDB Atlas.

## Características

- **CRUD Operations**: Crear, leer y eliminar reseñas
- **Validación de datos**: Validación robusta de entrada de datos
- **Base de datos**: MongoDB Atlas con Mongoose ODM
- **Estructura organizada**: Separación clara de responsabilidades

## Estructura del Proyecto

```
├── app.js                 # Archivo principal del servidor
├── routes.js             # Definición de rutas
├── package.json          # Dependencias y scripts
├── .env                  # Variables de entorno
├── config/
│   └── database.js       # Configuración de MongoDB
├── controllers/
│   └── reviewController.js # Lógica de negocio
├── middleware/
│   └── validation.js     # Validaciones de entrada
└── models/
    └── Review.js         # Modelo de datos Review
```

## Modelo de Datos - Review

```javascript
{
  user_email: String,        // Email del usuario (requerido, válido)
  rating: Number,           // Calificación 1-5 (requerido, entero)
  text_review: String,      // Texto de la reseña (requerido, max 1000 chars)
  img_attachments: [String], // URLs de imágenes adjuntas (opcional, max 10)
  createdAt: Date,          // Fecha de creación (automático)
  updatedAt: Date           // Fecha de actualización (automático)
}
```

## Endpoints de la API

### GET /api/reviews
Obtiene todas las reseñas ordenadas por fecha de creación (más recientes primero).

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [...]
}
```

### GET /api/reviews/:id
Obtiene una reseña específica por su ID.

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "data": {...}
}
```

### GET /api/reviews/user/:email
Obtiene todas las reseñas de un usuario específico por email.

### POST /api/reviews
Crea una nueva reseña.

**Body requerido:**
```json
{
  "user_email": "usuario@email.com",
  "rating": 5,
  "text_review": "Excelente producto!",
  "img_attachments": ["https://ejemplo.com/imagen1.jpg"]
}
```

**Respuesta exitosa (201):**
```json
{
  "success": true,
  "message": "Review created successfully",
  "data": {...}
}
```

### DELETE /api/reviews/:id
Elimina una reseña por su ID.

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "message": "Review deleted successfully",
  "data": {}
}
```

## Instalación y Configuración

1. **Instalar dependencias:**
```bash
npm install
```

2. **Configurar variables de entorno:**
Edita el archivo `.env` con tu cadena de conexión de MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://tu_usuario:tu_password@cluster.mongodb.net/reviews_db?retryWrites=true&w=majority
PORT=3000
NODE_ENV=development
```

3. **Ejecutar el servidor:**
```bash
# Modo producción
npm start

# Modo desarrollo (con nodemon)
npm run dev
```

## Validaciones Implementadas

- **user_email**: Debe ser un email válido
- **rating**: Debe ser un entero entre 1 y 5
- **text_review**: Debe tener entre 1 y 1000 caracteres
- **img_attachments**: Opcional, máximo 10 URLs válidas

## Manejo de Errores

La API devuelve respuestas JSON consistentes con los siguientes códigos de estado:
- **200**: Operación exitosa
- **201**: Recurso creado exitosamente
- **400**: Error de validación de datos
- **404**: Recurso no encontrado
- **500**: Error interno del servidor

## Tecnologías Utilizadas

- **Express.js**: Framework web para Node.js
- **MongoDB Atlas**: Base de datos en la nube
- **Mongoose**: ODM para MongoDB
- **express-validator**: Validación de datos de entrada
- **cors**: Manejo de CORS
- **dotenv**: Gestión de variables de entorno

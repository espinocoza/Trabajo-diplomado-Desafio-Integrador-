# 🎮 Retro Sanctuary API

API RESTful para gestionar una plataforma de coleccionistas de videojuegos retro. Permite registrar consolas y su catálogo de videojuegos con sistema de autenticación y autorización basado en roles.

## 🚀 Características

- ✅ Autenticación JWT
- ✅ Roles de usuario (User y Admin)
- ✅ CRUD completo de Consolas (solo Admin)
- ✅ CRUD completo de Videojuegos (usuarios autenticados)
- ✅ Soft delete para consolas
- ✅ Relaciones entre modelos con Mongoose
- ✅ Manejo global de errores
- ✅ Arquitectura MVC
- ✅ Seguridad con bcrypt para contraseñas

## 📋 Requisitos Previos

- Node.js (v14 o superior)
- MongoDB (local o MongoDB Atlas)
- npm o yarn

## 🔧 Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd trabajo-3
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   
   Crea un archivo `.env` en la raíz del proyecto basándote en `.env.example`:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/retro-sanctuary
   JWT_SECRET=tu_secreto_muy_seguro_aqui
   JWT_EXPIRES_IN=7d
   NODE_ENV=development
   ```

4. **Iniciar MongoDB**
   
   Si usas MongoDB local:
   ```bash
   mongod
   ```

5. **Iniciar el servidor**
   ```bash
   npm start
   ```
   
   Para modo desarrollo con auto-reload:
   ```bash
   npm run dev
   ```

El servidor estará corriendo en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
retro-sanctuary-api/
├── config/
│   └── database.js          # Configuración de MongoDB
├── controllers/
│   ├── authController.js    # Lógica de autenticación
│   ├── consoleController.js # Lógica de consolas
│   └── gameController.js    # Lógica de videojuegos
├── middlewares/
│   ├── auth.js              # Middleware de autenticación
│   └── errorHandler.js      # Manejo global de errores
├── models/
│   ├── User.js              # Modelo de Usuario
│   ├── Console.js           # Modelo de Consola
│   └── Game.js              # Modelo de Videojuego
├── routes/
│   ├── authRoutes.js        # Rutas de autenticación
│   ├── consoleRoutes.js     # Rutas de consolas
│   └── gameRoutes.js        # Rutas de videojuegos
├── utils/
│   ├── AppError.js          # Clase de error personalizada
│   └── catchAsync.js        # Wrapper para manejo de errores
├── app.js                   # Configuración de Express
├── server.js                # Punto de entrada
├── package.json
└── .env.example
```

## 🔐 Endpoints de la API

### Autenticación (Públicos)

#### Registrar Usuario
```http
POST /api/auth/register
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "email": "juan@ejemplo.com",
  "password": "password123"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "juan@ejemplo.com",
  "password": "password123"
}
```

**Respuesta:**
```json
{
  "status": "success",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "data": {
    "user": { ... }
  }
}
```

### Consolas

#### Listar Consolas (Público)
```http
GET /api/consoles
```

#### Obtener Consola por ID (Público)
```http
GET /api/consoles/:id
```

#### Crear Consola (Solo Admin)
```http
POST /api/consoles
Authorization: Bearer <token>
Content-Type: application/json

{
  "nombre": "PlayStation 2",
  "fabricante": "Sony",
  "añoLanzamiento": 2000
}
```

#### Actualizar Consola (Solo Admin)
```http
PUT /api/consoles/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "nombre": "PlayStation 2 Slim",
  "fabricante": "Sony",
  "añoLanzamiento": 2004
}
```

#### Eliminar Consola - Soft Delete (Solo Admin)
```http
DELETE /api/consoles/:id
Authorization: Bearer <token>
```

### Videojuegos

#### Listar Videojuegos (Público)
```http
GET /api/games
```

Respuesta incluye datos poblados de consola y usuario:
```json
{
  "status": "success",
  "results": 2,
  "data": {
    "games": [
      {
        "_id": "...",
        "titulo": "Final Fantasy X",
        "genero": "RPG",
        "precioEstimado": 45.99,
        "console": {
          "_id": "...",
          "nombre": "PlayStation 2",
          "fabricante": "Sony"
        },
        "createdBy": {
          "_id": "...",
          "nombre": "Juan Pérez",
          "email": "juan@ejemplo.com"
        }
      }
    ]
  }
}
```

#### Obtener Videojuego por ID (Público)
```http
GET /api/games/:id
```

#### Crear Videojuego (Usuario Autenticado)
```http
POST /api/games
Authorization: Bearer <token>
Content-Type: application/json

{
  "titulo": "Final Fantasy X",
  "genero": "RPG",
  "precioEstimado": 45.99,
  "console": "64f1a2b3c4d5e6f7g8h9i0j1"
}
```

#### Actualizar Videojuego (Creador o Admin)
```http
PUT /api/games/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "titulo": "Final Fantasy X HD",
  "precioEstimado": 59.99
}
```

#### Eliminar Videojuego (Creador o Admin)
```http
DELETE /api/games/:id
Authorization: Bearer <token>
```

## 🔑 Autenticación

Todas las rutas protegidas requieren un token JWT en el header:

```http
Authorization: Bearer <tu_token_jwt>
```

## 👥 Roles de Usuario

- **user**: Puede crear, editar y eliminar sus propios videojuegos
- **admin**: Puede gestionar consolas y todos los videojuegos

## 🛡️ Seguridad

- ✅ Contraseñas hasheadas con bcrypt
- ✅ JWT para autenticación
- ✅ Validación de datos con Mongoose
- ✅ Manejo de errores centralizado
- ✅ Variables de entorno para datos sensibles

## 🧪 Probar con Postman

Importa el archivo `Retro_Sanctuary_API.postman_collection.json` en Postman para probar todos los endpoints.

**Flujo de prueba sugerido:**
1. Registrar un usuario
2. Hacer login y copiar el token
3. Crear una consola (requiere admin)
4. Crear un videojuego con el token
5. Listar videojuegos para ver el populate

## ⚠️ Notas Importantes

- El primer usuario registrado debe ser promovido manualmente a admin en la base de datos
- Las consolas eliminadas usan soft delete (isDeleted: true)
- Los usuarios solo pueden editar/eliminar los videojuegos que crearon
- Los admins tienen permisos completos sobre todo

## 🐛 Solución de Problemas

### Error de conexión a MongoDB
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solución:** Asegúrate de que MongoDB esté corriendo con `mongod`

### Token inválido o expirado
**Solución:** Vuelve a hacer login para obtener un nuevo token

### No se puede crear consola
**Solución:** Verifica que tu usuario tenga rol 'admin' en la base de datos

## 📝 Licencia

ISC

## 👨‍💻 Autor

Desarrollado como proyecto educativo

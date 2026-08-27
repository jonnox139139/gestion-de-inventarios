# Sistema de Inventarios

<div align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js">
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL">
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
</div>

<div align="center">
  <h3>Sistema de gestión de inventarios — proyecto de laboratorio para Seguridad en Aplicaciones Software</h3>
  <p>
    <strong>Materia:</strong> Seguridad en Aplicaciones Software (COLINSO) — Agosto 2026 — PER<br>
    <strong>Versión:</strong> 1.0.0<br>
    <strong>Licencia:</strong> MIT
  </p>
</div>

---

## Descripción

Sistema web para la gestión de inventarios (productos, stock y movimientos) construido con
Node.js, Express, Sequelize y PostgreSQL en el backend, y una SPA ligera en HTML/JS/Tailwind CSS
en el frontend.

## Características

- **Autenticación:** registro/login con JWT y contraseñas encriptadas con bcryptjs.
- **Gestión de productos:** alta, edición, baja y consulta de stock en tiempo real.
- **Movimientos de inventario:** registro de entradas y salidas con motivo e historial.
- **Dashboard:** estadísticas del inventario (total de productos, stock bajo, movimientos del día).
- **SPA responsive:** interfaz construida con Tailwind CSS, sin build step.

## Arquitectura del Proyecto

```
software/
├── backend/
│   ├── src/
│   │   ├── config/            # Configuración (conexión a PostgreSQL, variables de entorno)
│   │   ├── middleware/        # auth (JWT), validation (Joi), errorHandler
│   │   ├── models/            # Usuario, Producto, Movimiento (Sequelize)
│   │   ├── routes/            # auth, productos, movimientos, test
│   │   ├── app.js             # Configuración de Express (middlewares, rutas)
│   │   ├── index.js / server.js
│   ├── scripts/                # crear-admin.js, sembrar-datos.js
│   └── tests/
├── frontend/
│   └── public/
│       ├── index.html
│       └── js/                 # api.js, auth.js, app.js
├── config/
│   ├── .env                    # Variables de entorno (no versionado)
│   └── .env.example
└── package.json
```

## Tecnologías

- **Backend:** Node.js 18+, Express, Sequelize (ORM), PostgreSQL 16.x
- **Frontend:** HTML5, CSS3, JavaScript (ES6+), Tailwind CSS y Font Awesome vía CDN, sin build step
- **Autenticación:** JWT + bcryptjs
- **Testing:** Jest + Supertest

El detalle de paquetes y versiones exactas está en la sección [Dependencias](#dependencias).

## Dependencias

### Dependencias de producción
| Paquete | Versión | Propósito |
|---------|---------|-----------|
| **express** | ^4.18.2 | Framework web para Node.js |
| **sequelize** | ^6.37.5 | ORM para PostgreSQL |
| **pg** | ^8.13.1 | Driver de PostgreSQL |
| **pg-hstore** | ^2.3.4 | Serialización hstore para Sequelize |
| **cors** | ^2.8.5 | Middleware para CORS |
| **dotenv** | ^16.3.1 | Carga de variables de entorno |
| **jsonwebtoken** | `8.5.1` | Generación y verificación de tokens JWT |
| **bcryptjs** | ^2.4.3 | Hash de contraseñas |
| **joi** | ^17.13.3 | Validación de esquemas |
| **express-validator** | ^7.0.1 | Validación de datos en Express |

### Dependencias de desarrollo
| Paquete | Versión | Propósito |
|---------|---------|-----------|
| **jest** | ^30.0.4 | Framework de testing |
| **supertest** | ^7.1.3 | Testing de APIs HTTP |
| **nodemon** | ^3.0.2 | Recarga automática en desarrollo |

### Frontend (CDN, sin build step)
| Librería | Versión | Propósito |
|----------|---------|-----------|
| **Tailwind CSS** | 3.x | Framework CSS |
| **Font Awesome** | 6.0 | Iconos |

```bash
npm install              # Instalar todas las dependencias
npm outdated             # Ver dependencias desactualizadas
npm audit                # Auditar vulnerabilidades conocidas
```

## Instalación

### Requisitos previos
- **Node.js** 18.x o superior
- **PostgreSQL** 16.x (local o en contenedor Docker/Podman)
- **npm** 8.x o superior
- **Git**

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd software
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Levantar PostgreSQL** (si no tienes una instancia ya disponible)
   ```bash
   docker run -d --name inventario-postgres -p 5432:5432 \
     -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=inventario_db \
     postgres:16-alpine
   ```
   También puedes usar una instancia gestionada (Supabase, Neon, Railway, RDS, etc.).

4. **Configurar variables de entorno**
   ```bash
   cp config/.env.example config/.env
   ```
   Edita `config/.env` con tus datos:
   ```env
   PORT=3000
   NODE_ENV=development
   HOST=localhost
   DATABASE_URL=postgres://usuario:password@localhost:5432/inventario_db
   JWT_SECRET=cambia-esto-por-una-clave-segura
   JWT_EXPIRES_IN=24h
   BCRYPT_SALT_ROUNDS=10
   CORS_ORIGIN=http://localhost:3000
   ```

5. **Crear el usuario administrador**
   ```bash
   npm run create-admin
   ```

6. **(Opcional) Cargar datos de ejemplo**
   ```bash
   npm run seed:demo
   ```

7. **Iniciar la aplicación**
   ```bash
   npm run dev      # modo desarrollo, con recarga automática
   npm start        # modo producción
   ```
   El servidor queda disponible en `http://localhost:3000`.

8. **Verificar que todo funciona**
   ```bash
   curl http://localhost:3000/api/test/health
   ```
   Debe responder `success: true`, `api: OK` y `database: connected`.

### Solución de problemas

| Problema | Causa habitual | Solución |
|----------|-----------------|----------|
| `Cannot connect to PostgreSQL` | `DATABASE_URL` incorrecta o el servidor de PostgreSQL no está accesible | Verifica host/puerto/usuario/contraseña y que el contenedor/servicio esté activo |
| `Port 3000 is already in use` | Otro proceso está usando el puerto | Cambia `PORT` en `config/.env` o libera el puerto en uso |
| `JWT Secret not defined` | Falta `JWT_SECRET` en `config/.env` | Añade la variable con una clave segura |

## Despliegue con Docker

La aplicación incluye `Dockerfile` y `docker-compose.yml` en la raíz del proyecto para
desplegarla en un servidor Linux. La base de datos PostgreSQL **no** se levanta en el
`docker-compose.yml`: el contenedor se conecta a la instancia indicada en `DATABASE_URL`
(local, en otro contenedor, o gestionada).

### Requisitos en el servidor
- Docker Engine 24+ y el plugin `docker compose`.
- Conectividad de red desde el servidor hacia el host/puerto de PostgreSQL configurado en
  `DATABASE_URL`.

### Pasos

1. **Copiar el proyecto al servidor** (git clone, rsync, scp, etc.).

2. **Crear `config/.env`** a partir de la plantilla, con los datos reales de producción:
   ```bash
   cp config/.env.example config/.env
   nano config/.env
   ```
   Como mínimo define `DATABASE_URL`, `JWT_SECRET` y `CORS_ORIGIN`. Este archivo nunca se
   copia dentro de la imagen (está excluido vía `.dockerignore`); se inyecta en el contenedor
   en tiempo de ejecución.

   En un servidor donde conviven otras aplicaciones, comprueba antes qué puertos están libres
   (`ss -tlnp`) y define el puerto del host en un `.env` **en la raíz del proyecto** (distinto
   de `config/.env`; este lo usa `docker compose` para sustituir variables, no la aplicación):
   ```bash
   echo "HOST_PORT=8091" > .env
   ```
   Si no se define `HOST_PORT`, `docker-compose.yml` publica por defecto el puerto 3000. El
   contenedor siempre escucha internamente en el puerto 3000 (o el que indique `PORT` en
   `config/.env`); `HOST_PORT` solo controla a qué puerto del host se mapea.

3. **Construir y levantar el contenedor**
   ```bash
   docker compose up -d --build
   ```

4. **Ejecutar la creación del admin y/o los datos de ejemplo** (una sola vez, dentro del contenedor ya en ejecución):
   ```bash
   docker compose exec app node backend/scripts/crear-admin.js
   docker compose exec app node backend/scripts/sembrar-datos.js
   ```

5. **Verificar el estado**
   ```bash
   docker compose ps
   curl http://localhost:${HOST_PORT:-3000}/api/test/health
   docker compose logs -f app
   ```

### Comandos útiles

```bash
docker compose build              # Reconstruir la imagen tras cambios en el código
docker compose up -d              # Levantar en segundo plano
docker compose down               # Detener y eliminar el contenedor
docker compose logs -f app        # Ver logs en tiempo real
```

También puede construirse y ejecutarse sin `docker compose`:

```bash
docker build -t sistema-inventarios .
docker run -d --name sistema-inventarios \
  --env-file config/.env \
  -p 3000:3000 \
  sistema-inventarios
```

## Scripts Disponibles

```bash
npm run dev              # Servidor con recarga automática (nodemon)
npm start                # Servidor en modo producción
npm run server           # Levanta backend/src/app.js directamente
npm run server:dev       # Igual, con nodemon
npm run create-admin     # Crea/reemplaza el usuario administrador por defecto
npm run seed:demo        # Carga datos de ejemplo (productos y movimientos)
npm test                 # Ejecuta las pruebas con Jest
npm run test:watch       # Pruebas en modo observación
```

## Usuario por Defecto

Tras ejecutar `npm run create-admin`:

- **Email:** `admin@inventarios.com`
- **Contraseña:** `admin123`

## API Endpoints

### Autenticación (`/api/auth`)
```http
POST   /api/auth/registro       # Registrar usuario
POST   /api/auth/login          # Iniciar sesión, devuelve JWT
GET    /api/auth/usuario/:id    # Obtener datos de un usuario por id (requiere token)
```

### Productos (`/api/productos`)
```http
GET    /api/productos           # Listar todos los productos
GET    /api/productos/buscar    # Buscar productos por nombre (?nombre=)
POST   /api/productos           # Crear nuevo producto
PUT    /api/productos/:id       # Actualizar producto
DELETE /api/productos/:id       # Eliminar producto
PATCH  /api/productos/:id/stock # Registrar entrada/salida de stock
```

### Movimientos (`/api/movimientos`)
```http
GET    /api/movimientos         # Listar los últimos 50 movimientos (con su producto)
```

### Pruebas (`/api/test`)
```http
GET    /api/test/test           # Verificar funcionamiento de la API
GET    /api/test/health         # Verificar estado del servidor y la conexión a BD
```

Todas las rutas (salvo login/registro) requieren cabecera `Authorization: Bearer <token>`.

## Modelos de Datos

### Usuario
```javascript
{
  nombre: String,
  email: String,          // único
  contraseña: String,     // hasheada con bcrypt antes de guardar
  rol: String,             // 'usuario' por defecto
  activo: Boolean
}
```

### Producto
```javascript
{
  codigo: String,          // único
  nombre: String,
  descripcion: String,
  precio: Decimal,
  stock: Integer
}
```

### Movimiento
```javascript
{
  productoId: Integer,     // referencia a Producto
  tipo: 'entrada' | 'salida',
  cantidad: Integer,
  motivo: String
}
```

## Testing

```bash
npm test
npm run test:watch
```

## Seguridad

- Tokens JWT con expiración.
- Contraseñas encriptadas con bcryptjs (nunca en texto plano en la base de datos).
- Validación básica de tipos/campos requeridos en los endpoints.

---

<div align="center">
  <sub>Sistema de Inventarios — MIT License</sub>
</div>

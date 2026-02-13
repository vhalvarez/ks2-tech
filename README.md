# 🏠 Real Estate Management System

Sistema fullstack de gestión inmobiliaria con autenticación JWT, CRUD completo y dashboard interactivo.

> **Prueba Técnica de KS2 Tech** - Desarrollado con Clean Architecture, TypeScript, React y PostgreSQL

---

## 📋 Tabla de Contenidos

- [Stack Tecnológico](#-stack-tecnológico)
- [Características Principales](#-características-principales)
- [Instalación](#-instalación)
- [Acceso a la Aplicación](#-acceso-a-la-aplicación)
- [API Endpoints](#-api-endpoints)
- [Arquitectura](#-arquitectura)
- [Base de Datos](#-base-de-datos)

---

## 🛠️ Stack Tecnológico

### Backend
- **Node.js** 20+ con TypeScript
- **Express.js** - Framework web
- **PostgreSQL 16** - Base de datos
- **Sequelize ORM** - Modelado de datos
- **JWT** - Autenticación
- **Bcrypt** - Encriptación de contraseñas
- **Zod** - Validación de datos

### Frontend
- **React 18** con TypeScript
- **Vite** - Build tool
- **React Router v6** - Navegación
- **Tailwind CSS** - Estilos
- **Axios** - Cliente HTTP
- **Lucide Icons** - Iconografía

### Infraestructura
- **Docker & Docker Compose** - Containerización
- **Clean Architecture** - Separación de responsabilidades
- **DDD** - Domain Driven Design

---

## ✨ Características Principales

### Funcionalidades Core
- ✅ **Autenticación completa** (Registro, Login, Sesiones con JWT)
- ✅ **Gestión de Usuarios** - CRUD completo con validaciones
- ✅ **Gestión de Inmuebles** - CRUD con relación a vendedores
- ✅ **Dashboard Interactivo** - Gráficos circulares animados en tiempo real
- ✅ **Búsqueda y Filtros** - Por dirección, precio, estado
- ✅ **Protección de Rutas** - Públicas y privadas
- ✅ **Notificaciones Toast** - Feedback visual al usuario

### Características Técnicas
- 🏗️ **Clean Architecture** - Capas bien definidas (Domain, Application, Infrastructure, Presentation)
- 🔒 **Seguridad Robusta** - Rate limiting, validaciones estrictas, protección XSS/SQL Injection
- 📦 **Auto-setup de BD** - Creación automática de tablas, índices y constraints
- 🔗 **Relaciones Completas** - User ↔ House con eager loading
- ✅ **Validación en Tiempo Real** - Frontend y backend con mensajes amigables
- 🎨 **UI Profesional** - Tema oscuro moderno con Tailwind CSS

---

## 🚀 Instalación

### Requisitos Previos

Solo necesitas tener instalado:
- **Docker Desktop** ([Descargar aquí](https://www.docker.com/products/docker-desktop/))

Verifica que Docker esté corriendo:
```bash
docker --version
docker-compose --version
```

### Instalación en 3 Pasos

```bash
# 1. Clonar el repositorio
git clone <tu-repositorio>
cd ks2

# 2. Configurar variables de entorno
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# 3. Levantar todos los servicios
docker-compose up -d
```

**¡Eso es todo!** 🎉

> ⚠️ **Importante:** El paso 2 es **obligatorio**. La aplicación no puede inicializarse sin los archivos `.env` porque necesita las variables de entorno para conectarse a la base de datos y configurar el servidor.

Docker se encargará automáticamente de:
- ✅ Descargar las imágenes necesarias
- ✅ Instalar todas las dependencias (npm install)
- ✅ Construir el backend y frontend
- ✅ Crear la base de datos PostgreSQL
- ✅ Ejecutar el auto-setup de la BD (tablas, índices, constraints)
- ✅ Levantar los 3 servicios (DB, API, Frontend)

### Verificar que todo esté corriendo

```bash
docker ps
```

Deberías ver 3 contenedores activos:
- `ks2-db-1` - PostgreSQL (puerto 5432)
- `ks2-api-1` - Backend API (puerto 4000)
- `ks2-client-1` - Frontend React (puerto 5173)

---

## 🎯 Acceso a la Aplicación

### Frontend (Interfaz Web)
```
http://localhost:5173
```

### Backend (API REST)
```
http://localhost:4000
```

### Primera Vez - Crear Cuenta

1. Abre tu navegador en **http://localhost:5173**
2. Haz clic en **"Registrarse"**
3. Completa el formulario:
   - **Nombre:** Tu nombre completo
   - **Email:** Tu correo electrónico
   - **Contraseña:** Mínimo 8 caracteres (mayúscula, minúscula, número, carácter especial)
   - Ejemplo: `Admin123@`
4. Haz clic en **"Registrarse"**
5. Inicia sesión con tus credenciales

### Navegación en la App

**Dashboard** (`/dashboard`)
- Gráfico circular de distribución de propiedades
- 4 mini gráficos con métricas clave
- Últimas propiedades y usuarios activos

**Usuarios** (`/users`)
- Ver lista de usuarios registrados
- Agregar, editar y eliminar usuarios
- Filtrar por estado (activo/inactivo)
- **Nota:** No puedes eliminar tu propia cuenta

**Inmuebles** (`/houses`)
- Ver lista de propiedades
- Crear nueva propiedad (seleccionar vendedor/agente)
- Editar y eliminar propiedades
- Filtrar por estado (disponible/pendiente/vendido)
- Filtrar por rango de precios
- Buscar por dirección

---

## 🔌 API Endpoints

Base URL: `http://localhost:4000`

### Autenticación (Públicos)

#### Registrar Usuario
```http
POST /auth/register
Content-Type: application/json

{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "Password123@",
  "isActive": true
}

Response 201:
{
  "id": "uuid",
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "isActive": true
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "Password123@"
}

Response 200:
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { "id": "uuid", "name": "Juan Pérez", "email": "juan@example.com" }
}
```

### Usuarios (Requieren Autenticación)

Todos los endpoints requieren header:
```
Authorization: Bearer <token>
```

#### Listar Usuarios
```http
GET /users

Response 200:
[
  {
    "id": "uuid",
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Actualizar Usuario
```http
PUT /users/:id
Content-Type: application/json

{
  "name": "Juan Pérez Updated",
  "email": "juan.new@example.com",
  "password": "NewPassword123@",  // Opcional
  "isActive": false
}
```

#### Eliminar Usuario
```http
DELETE /users/:id

Response 200:
{
  "success": true
}
```

### Inmuebles (Requieren Autenticación)

#### Crear Propiedad
```http
POST /houses
Content-Type: application/json

{
  "address": "Av. Principal 123, Ciudad",
  "price": 250000,
  "status": "available",  // available | pending | sold
  "sellerId": "uuid-del-vendedor"
}

Response 201:
{
  "id": "uuid",
  "address": "Av. Principal 123, Ciudad",
  "price": "250000.00",
  "status": "available",
  "sellerId": "uuid-del-vendedor",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### Listar Propiedades
```http
GET /houses

Response 200:
[
  {
    "id": "uuid",
    "address": "Av. Principal 123, Ciudad",
    "price": "250000.00",
    "status": "available",
    "sellerId": "uuid",
    "seller": {
      "id": "uuid",
      "name": "Juan Pérez",
      "email": "juan@example.com"
    },
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Obtener Propiedad por ID
```http
GET /houses/:id
```

#### Actualizar Propiedad
```http
PUT /houses/:id
Content-Type: application/json

{
  "address": "Nueva dirección",
  "price": 300000,
  "status": "sold",
  "sellerId": "uuid"
}
```

#### Eliminar Propiedad
```http
DELETE /houses/:id

Response 200:
{
  "success": true
}
```

### Dashboard (Requiere Autenticación)

#### Estadísticas
```http
GET /dashboard/stats

Response 200:
{
  "totalSales": 0,
  "activeListings": 5,
  "soldListings": 3,
  "totalUsers": 10,
  "activeUsers": 8
}
```

---

## 🏗️ Arquitectura

### Backend - Clean Architecture

```
backend/
├── src/
│   ├── domain/              # Capa de Dominio
│   │   ├── entities/        # Entidades de negocio (User, House)
│   │   └── repositories/    # Interfaces de repositorios
│   │
│   ├── application/         # Capa de Aplicación
│   │   ├── use-cases/       # Casos de uso (CreateUser, ListHouses, etc.)
│   │   └── dtos/            # Data Transfer Objects con Zod
│   │
│   ├── infrastructure/      # Capa de Infraestructura
│   │   ├── database/        # Configuración de Sequelize
│   │   ├── models/          # Modelos de Sequelize (UserModel, HouseModel)
│   │   ├── repositories/    # Implementaciones de repositorios
│   │   ├── security/        # JWT, Bcrypt
│   │   └── di/              # Dependency Injection Container
│   │
│   ├── presentation/        # Capa de Presentación
│   │   ├── controllers/     # Controladores HTTP
│   │   ├── middlewares/     # Auth, validación, rate limiting
│   │   └── routes/          # Definición de rutas
│   │
│   ├── config/              # Configuración (env, database)
│   ├── utils/               # Utilidades (errors, async handler)
│   └── server.ts            # Punto de entrada
```

**Principios aplicados:**
- ✅ Separación de responsabilidades
- ✅ Inversión de dependencias
- ✅ Inyección de dependencias
- ✅ Single Responsibility Principle
- ✅ Open/Closed Principle

### Frontend - Arquitectura por Features

```
frontend/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── layout/          # Layout, Sidebar, Navbar
│   │   ├── houses/          # HouseFormModal
│   │   ├── AddUser.tsx      # Formulario agregar usuario
│   │   ├── EditUserModal.tsx # Modal editar usuario
│   │   ├── ProtectedRoute.tsx
│   │   └── PublicOnlyRoute.tsx
│   │
│   ├── pages/               # Páginas principales
│   │   ├── DashboardPage.tsx
│   │   ├── UsersPage.tsx
│   │   ├── HousesPage.tsx
│   │   ├── LoginPage.tsx
│   │   └── RegisterPage.tsx
│   │
│   ├── services/            # API clients (auth, users, houses, dashboard)
│   ├── hooks/               # Custom hooks (useAuth, useFormState)
│   ├── context/             # Context providers (ToastContext, AuthContext)
│   ├── utils/               # Utilidades (errorMessages, validation, storage)
│   └── App.tsx              # Configuración de rutas
```

---

## 🗄️ Base de Datos

### Modelo Relacional

```
┌─────────────────┐         ┌──────────────────┐
│     users       │         │      houses      │
├─────────────────┤         ├──────────────────┤
│ id (PK)         │◄───────┤│ id (PK)          │
│ name            │ 1    N ││ address          │
│ email (UNIQUE)  │         ││ price            │
│ password        │         ││ status           │
│ isActive        │         ││ sellerId (FK)    │
│ createdAt       │         ││ createdAt        │
│ updatedAt       │         ││ updatedAt        │
└─────────────────┘         └──────────────────┘

Relación: Un usuario puede tener muchas propiedades (1:N)
```

### Auto-Setup de Base de Datos

Al iniciar el backend por primera vez, se ejecuta automáticamente:

**1. Sincronización de Tablas**
```sql
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  "isActive" BOOLEAN DEFAULT true,
  "createdAt" TIMESTAMP NOT NULL,
  "updatedAt" TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS houses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  address VARCHAR(255) NOT NULL,
  price DECIMAL(12,2) NOT NULL,
  status VARCHAR(50) NOT NULL,
  "sellerId" UUID NOT NULL,
  "createdAt" TIMESTAMP NOT NULL,
  "updatedAt" TIMESTAMP NOT NULL,
  FOREIGN KEY ("sellerId") REFERENCES users(id)
);
```

**2. Índices de Optimización (11 índices)**
```sql
-- Índices de Primary Keys
CREATE INDEX idx_users_id ON users(id);
CREATE INDEX idx_houses_id ON houses(id);

-- Índices de Foreign Keys
CREATE INDEX idx_houses_seller_id ON houses("sellerId");

-- Índices de Búsqueda
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_active ON users("isActive");
CREATE INDEX idx_houses_status ON houses(status);
CREATE INDEX idx_houses_price ON houses(price);

-- Índices Compuestos
CREATE INDEX idx_users_email_active ON users(email, "isActive");
CREATE INDEX idx_houses_status_seller ON houses(status, "sellerId");

-- Índices de Ordenamiento
CREATE INDEX idx_users_created_at ON users("createdAt" DESC);
CREATE INDEX idx_houses_created_at ON houses("createdAt" DESC);
```

**3. Constraints de Validación (4 constraints)**
```sql
-- Email único
ALTER TABLE users ADD CONSTRAINT unique_email UNIQUE (email);

-- Precio positivo
ALTER TABLE houses ADD CONSTRAINT check_price_positive
  CHECK (price > 0);

-- Estado válido
ALTER TABLE houses ADD CONSTRAINT check_status_valid
  CHECK (status IN ('available', 'sold'));

-- Foreign Key
ALTER TABLE houses ADD CONSTRAINT fk_seller
  FOREIGN KEY ("sellerId") REFERENCES users(id) ON DELETE CASCADE;
```

**4. Full-Text Search**
```sql
-- Índice GIN para búsqueda de texto completo en direcciones
CREATE INDEX idx_houses_address_fulltext ON houses
  USING gin(to_tsvector('spanish', address));
```

**5. Análisis de Base de Datos**
```sql
-- Actualiza estadísticas para el query planner
ANALYZE users;
ANALYZE houses;
```

**Logs esperados en el backend:**
```
🚀 Iniciando setup de base de datos...
✅ Tablas sincronizadas
📊 Configurando índices de base de datos...
✅ Índices configurados correctamente
🔒 Configurando constraints de base de datos...
✅ Constraints configurados correctamente
🔍 Configurando búsqueda full-text...
✅ Índice full-text creado
📈 Analizando base de datos para optimizar queries...
✅ Base de datos analizada
✅ Setup de base de datos completado exitosamente
API running on port 4000
```

### Acceder a la Base de Datos

Si necesitas acceder directamente a PostgreSQL:

```bash
# Conectar al contenedor de PostgreSQL
docker exec -it ks2-db-1 psql -U postgres -d real_estate_management

# Listar tablas
\dt

# Ver estructura de una tabla
\d users
\d houses

# Ver índices
\di

# Consultas de ejemplo
SELECT * FROM users;
SELECT * FROM houses;

-- Ver propiedades con información del vendedor
SELECT
  h.*,
  u.name as seller_name,
  u.email as seller_email
FROM houses h
JOIN users u ON h."sellerId" = u.id;

# Salir
\q
```

---

## 🔒 Seguridad

- ✅ **Contraseñas encriptadas** con bcrypt (10 salt rounds)
- ✅ **JWT** con expiración de 24 horas
- ✅ **Rate Limiting** - 100 requests / 15 minutos por IP
- ✅ **Validación estricta** con Zod en todos los endpoints
- ✅ **Protección SQL Injection** - Sequelize ORM parametrizado
- ✅ **Protección XSS** - Sanitización de inputs
- ✅ **CORS** configurado
- ✅ **Variables de entorno** para secretos
- ✅ **Protección auto-eliminación** - No puedes eliminar tu propia cuenta

---

## 🧪 Testing

Para ejecutar los tests (opcional):

```bash
# Backend tests
docker exec -it ks2-api-1 npm test

# Frontend E2E tests
docker exec -it ks2-client-1 npm run test:e2e
```

---

## 🛑 Detener la Aplicación

```bash
# Detener contenedores
docker-compose down

# Detener y eliminar volúmenes (borrar datos)
docker-compose down -v
```

---

## 🐛 Solución de Problemas

### Los contenedores no inician
```bash
# Ver logs
docker-compose logs

# Ver logs de un servicio específico
docker-compose logs api
docker-compose logs client
docker-compose logs db
```

### Puerto ya en uso
```bash
# Ver qué proceso usa el puerto
lsof -i :4000  # Backend
lsof -i :5173  # Frontend
lsof -i :5432  # PostgreSQL

# Detener Docker y reiniciar
docker-compose down
docker-compose up -d
```

### Reiniciar desde cero
```bash
# Eliminar todo (contenedores, volúmenes, imágenes)
docker-compose down -v --rmi all

# Levantar nuevamente
docker-compose up -d --build
```

---

## 📄 Estructura del Proyecto

```
ks2/
├── backend/                 # Backend Node.js + Express + TypeScript
│   ├── src/                 # Código fuente
│   ├── Dockerfile           # Configuración Docker para backend
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                # Frontend React + Vite + TypeScript
│   ├── src/                 # Código fuente
│   ├── Dockerfile           # Configuración Docker para frontend
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
│
├── docker-compose.yml       # Orquestación de servicios
├── .env                     # Variables de entorno
├── .gitignore
└── README.md
```

---

## 📝 Notas Técnicas

### Decisiones de Arquitectura

1. **Clean Architecture**: Separación clara de responsabilidades, facilita testing y mantenimiento
2. **Docker**: Garantiza consistencia entre desarrollo y producción
3. **Auto-setup DB**: Elimina migraciones manuales, simplifica onboarding
4. **TypeScript**: Type safety en todo el stack
5. **Zod**: Validación runtime con tipos inferidos
6. **JWT**: Autenticación stateless y escalable
7. **Sequelize**: ORM robusto con protección SQL injection

### Performance

- **11 índices** en base de datos para queries optimizadas
- **Eager loading** de relaciones (seller en houses)
- **Full-text search** en PostgreSQL para búsquedas rápidas
- **Rate limiting** para prevenir abuso de API
- **Vite HMR** para desarrollo rápido en frontend

---

## 👨‍💻 Desarrollado por

Este proyecto fue desarrollado como prueba técnica aplicando:
- ✅ Clean Architecture
- ✅ SOLID Principles
- ✅ Domain Driven Design
- ✅ Best Practices de seguridad
- ✅ Testing automatizado
- ✅ Documentación completa

---

**¿Preguntas?** Revisa la sección de [Solución de Problemas](#-solución-de-problemas) o los logs de Docker.

**¡Disfruta explorando la aplicación!** 🚀

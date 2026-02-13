# Objetivo General

Desarrollar una aplicación fullstack para la gestión de usuarios y ventas de inmuebles, que
incluya funcionalidades de registro, inicio de sesión, y operaciones CRUD tanto para los usuarios
como para las ventas de inmuebles. La aplicación deberá contar con un frontend en React y un
backend en Node.js con Express, PostgreSQL y Sequelize.

# Frontend: React (Vite)

## Requisitos

1. Estructura del Proyecto

Inicializa el proyecto con Vite.
Organiza carpetas como components, pages, services, utils, etc.

2. Autenticación

Formulario de registro de usuario.
Formulario de inicio de sesión.
Manejo de JWT para proteger rutas privadas.
Persistencia de sesión en localStorage.

3. Gestión de Usuarios e Inmuebles

UserList: mostrar usuarios registrados.
UserItem: mostrar información individual y eliminar usuario.
AddUser: formulario para agregar usuario.
InmuebleList: listado de inmuebles registrados en el sistema.
AddInmueble: formulario para registrar nueva venta de inmueble.
EditInmueble: formulario para editar detalles de una venta existente.
Filtrado de ventas por estado (vendido / disponible).

4. Estado y Efectos

Uso de useState, useEffect y custom hooks para manejo de datos.
Persistencia en localStorage si se desea extender la experiencia offline.

5. Extras Opcionales

Estilos con Tailwind CSS.
Indicadores visuales de estado (inmuebles vendidos / disponibles).
Búsqueda de inmuebles por dirección o rango de precios.

# Backend: Node.js + Express + PostgreSQL + Sequelize

## Requisitos

1. Configuración
Inicializa el proyecto con npm init.
Instala express, sequelize, pg, bcrypt, jsonwebtoken, dotenv, cors.

2. Base de Datos

Base de datos: real_estate_management.
Modelos:
User: id, name, email, password, isActive, createdAt, updatedAt.
House: id, address, price, status, sellerId, createdAt, updatedAt.

3. Relaciones

Un User puede tener muchos Inmuebles vendidos (relación uno a muchos).
Foreign key sellerId en el modelo House referenciando User.

4. Rutas y Controladores

Usuarios
POST /auth/register – Registro
POST /auth/login – Login con JWT
GET /users – Listado (auth)
PUT /users/:id – Editar (auth)
DELETE /users/:id – Eliminar (auth)

Ventas de Casas
POST /houses – Crear nueva venta (auth)
GET /houses – Listar ventas (auth)
GET /houses/:id – Detalles de una venta (auth)
PUT /houses/:id – Editar venta (auth)
DELETE /houses/:id – Eliminar venta (auth)

5. Seguridad y Validación

Validar email único y formato.
Encriptar contraseña con bcrypt.
Proteger rutas con middleware JWT.
Validaciones para campos obligatorios (name, email, price, address).
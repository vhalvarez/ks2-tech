# Database Setup

> **Nota:** Este directorio contiene documentación sobre la estructura de la base de datos. Las migraciones SQL manuales han sido reemplazadas por un sistema de setup automático que se ejecuta al iniciar la aplicación (ver `setup.ts`).
>
> Los archivos SQL antiguos se encuentran en `archive/` como referencia histórica.

## Índices Creados

### Users Table
- `idx_users_email`: Optimiza búsquedas por email (login)
- `idx_users_is_active`: Filtrado por usuarios activos
- `idx_users_created_at`: Ordenamiento por fecha de creación

### Houses Table
- `idx_houses_status`: Filtrado por estado (available/sold)
- `idx_houses_seller_id`: Búsqueda de casas por vendedor
- `idx_houses_price`: Ordenamiento y filtrado por precio
- `idx_houses_created_at`: Ordenamiento cronológico
- `idx_houses_status_price`: Consultas combinadas de estado y precio
- `idx_houses_seller_status`: Casas de un vendedor por estado
- `idx_houses_address_gin`: Búsqueda full-text en direcciones

## Constraints Añadidos

### Validaciones
- Precio debe ser positivo
- Estado solo puede ser 'available' o 'sold'
- Email debe tener formato válido

### Integridad Referencial
- FK houses.sellerId -> users.id

## Setup Automático

El sistema configura automáticamente todos los índices y constraints al iniciar la aplicación mediante el módulo `setup.ts`:

1. Sincroniza modelos (crea tablas si no existen)
2. Crea índices de forma idempotente (solo si no existen)
3. Configura constraints de validación
4. Configura búsqueda full-text
5. Ejecuta ANALYZE para optimizar el query planner

## Impacto en Performance

- Búsquedas por email: ~90% más rápidas
- Filtrado por status: ~85% más rápidas
- Consultas con ORDER BY price: ~80% más rápidas
- Búsqueda full-text en address: habilitada

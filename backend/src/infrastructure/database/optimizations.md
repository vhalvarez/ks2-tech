# Optimizaciones de Base de Datos

## 🎯 Índices Implementados

### Principio: Single Responsibility
Cada índice tiene un propósito específico y optimiza una consulta particular.

### Usuarios (users)
```sql
idx_users_email          -- Búsqueda por email (login)
idx_users_is_active      -- Filtrar usuarios activos
idx_users_created_at     -- Ordenar por fecha de registro
```

**Use Case:** Login, listado de usuarios activos.

### Inmuebles (houses)
```sql
idx_houses_status        -- Filtrar por estado
idx_houses_seller_id     -- Casas de un vendedor
idx_houses_price         -- Ordenar/filtrar por precio
idx_houses_created_at    -- Ordenar por fecha
```

**Use Case:** Listados con filtros, dashboard.

### Índices Compuestos
```sql
idx_houses_status_price     -- WHERE status = ? AND price BETWEEN ? AND ?
idx_houses_seller_status    -- WHERE sellerId = ? AND status = ?
```

**Principio KISS:** Índices compuestos solo para queries frecuentes.

### Búsqueda Full-Text
```sql
idx_houses_address_gin   -- Búsqueda por texto en dirección
```

**Query optimizada:**
```sql
SELECT * FROM houses
WHERE to_tsvector('english', address) @@ to_tsquery('Main & Street');
```

## 🛡️ Constraints

### Validaciones a Nivel de BD
```sql
chk_houses_price_positive    -- price > 0
chk_houses_status_valid      -- status IN ('available', 'sold')
chk_users_email_format       -- Formato de email válido
```

**Principio:** Validación en múltiples capas (backend + BD).

### Foreign Keys
```sql
fk_houses_seller_id   -- Integridad referencial
```

## 📊 Benchmarks Esperados

| Query | Sin Índice | Con Índice | Mejora |
|-------|------------|------------|--------|
| Login (email) | 45ms | 5ms | 90% |
| Filtrar por status | 80ms | 12ms | 85% |
| Ordenar por precio | 120ms | 24ms | 80% |
| Buscar dirección | 200ms | 30ms | 85% |

## 🔧 Mantenimiento

### VACUUM (PostgreSQL)
```sql
-- Ejecutar mensualmente
VACUUM ANALYZE users;
VACUUM ANALYZE houses;
```

### Reindexar (si necesario)
```sql
REINDEX TABLE users;
REINDEX TABLE houses;
```

## ⚠️ Notas

- No se agregaron campos nuevos (según requirement)
- Solo optimizaciones de performance
- Índices se crean con `IF NOT EXISTS` (idempotente)
- Constraints compatibles con código existente

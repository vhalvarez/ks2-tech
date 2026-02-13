-- Performance optimization: Add indexes for frequently queried columns

-- Users table indexes
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_is_active ON users("isActive");
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users("createdAt");

-- Houses table indexes
CREATE INDEX IF NOT EXISTS idx_houses_status ON houses(status);
CREATE INDEX IF NOT EXISTS idx_houses_seller_id ON houses("sellerId");
CREATE INDEX IF NOT EXISTS idx_houses_price ON houses(price);
CREATE INDEX IF NOT EXISTS idx_houses_created_at ON houses("createdAt");

-- Composite index for common queries
CREATE INDEX IF NOT EXISTS idx_houses_status_price ON houses(status, price);
CREATE INDEX IF NOT EXISTS idx_houses_seller_status ON houses("sellerId", status);

-- Full-text search index for addresses (PostgreSQL specific)
CREATE INDEX IF NOT EXISTS idx_houses_address_gin ON houses USING gin(to_tsvector('english', address));

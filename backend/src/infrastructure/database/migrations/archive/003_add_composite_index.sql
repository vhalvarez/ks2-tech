-- Additional composite index for dashboard queries
-- Optimizes: SELECT * FROM houses WHERE status = ? ORDER BY createdAt DESC

CREATE INDEX IF NOT EXISTS idx_houses_status_created
  ON houses(status, "createdAt" DESC);

-- Analyze tables after index creation
ANALYZE houses;

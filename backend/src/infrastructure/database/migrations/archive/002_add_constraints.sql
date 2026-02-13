-- Add constraints for data integrity

-- Houses table constraints
ALTER TABLE houses
  ADD CONSTRAINT chk_houses_price_positive
  CHECK (price > 0);

ALTER TABLE houses
  ADD CONSTRAINT chk_houses_status_valid
  CHECK (status IN ('available', 'sold'));

-- Users table constraints
ALTER TABLE users
  ADD CONSTRAINT chk_users_email_format
  CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

-- Foreign key for houses -> users (if not already exists)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'fk_houses_seller_id'
  ) THEN
    ALTER TABLE houses
      ADD CONSTRAINT fk_houses_seller_id
      FOREIGN KEY ("sellerId")
      REFERENCES users(id)
      ON DELETE RESTRICT;
  END IF;
END $$;

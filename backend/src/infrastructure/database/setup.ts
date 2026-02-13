import { QueryInterface } from "sequelize";
import { sequelize } from "../../config/database.js";

const setupIndexes = async (queryInterface: QueryInterface) => {
  console.log("📊 Configurando índices de base de datos...");

  try {
    // Users indexes
    await queryInterface.addIndex("users", ["email"], {
      name: "idx_users_email",
      unique: false,
      concurrently: true
    }).catch(() => console.log("  ℹ️  idx_users_email ya existe"));

    await queryInterface.addIndex("users", ["isActive"], {
      name: "idx_users_is_active",
      concurrently: true
    }).catch(() => console.log("  ℹ️  idx_users_is_active ya existe"));

    await queryInterface.addIndex("users", ["createdAt"], {
      name: "idx_users_created_at",
      concurrently: true
    }).catch(() => console.log("  ℹ️  idx_users_created_at ya existe"));

    // Houses indexes
    await queryInterface.addIndex("houses", ["status"], {
      name: "idx_houses_status",
      concurrently: true
    }).catch(() => console.log("  ℹ️  idx_houses_status ya existe"));

    await queryInterface.addIndex("houses", ["sellerId"], {
      name: "idx_houses_seller_id",
      concurrently: true
    }).catch(() => console.log("  ℹ️  idx_houses_seller_id ya existe"));

    await queryInterface.addIndex("houses", ["price"], {
      name: "idx_houses_price",
      concurrently: true
    }).catch(() => console.log("  ℹ️  idx_houses_price ya existe"));

    await queryInterface.addIndex("houses", ["createdAt"], {
      name: "idx_houses_created_at",
      concurrently: true
    }).catch(() => console.log("  ℹ️  idx_houses_created_at ya existe"));

    // Composite indexes
    await queryInterface.addIndex("houses", ["status", "price"], {
      name: "idx_houses_status_price",
      concurrently: true
    }).catch(() => console.log("  ℹ️  idx_houses_status_price ya existe"));

    await queryInterface.addIndex("houses", ["sellerId", "status"], {
      name: "idx_houses_seller_status",
      concurrently: true
    }).catch(() => console.log("  ℹ️  idx_houses_seller_status ya existe"));

    // Status + CreatedAt for dashboard
    await queryInterface.addIndex("houses", ["status", "createdAt"], {
      name: "idx_houses_status_created",
      concurrently: true
    }).catch(() => console.log("  ℹ️  idx_houses_status_created ya existe"));

    console.log("✅ Índices configurados correctamente");
  } catch (error) {
    console.error("❌ Error configurando índices:", error);
    throw error;
  }
};

const setupConstraints = async () => {
  console.log("🔒 Configurando constraints de base de datos...");

  try {
    await sequelize.query(`
      DO $$
      BEGIN
        -- Houses constraints
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint WHERE conname = 'chk_houses_price_positive'
        ) THEN
          ALTER TABLE houses ADD CONSTRAINT chk_houses_price_positive CHECK (price > 0);
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint WHERE conname = 'chk_houses_status_valid'
        ) THEN
          ALTER TABLE houses ADD CONSTRAINT chk_houses_status_valid CHECK (status IN ('available', 'sold'));
        END IF;

        -- Users constraints
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint WHERE conname = 'chk_users_email_format'
        ) THEN
          ALTER TABLE users ADD CONSTRAINT chk_users_email_format
            CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$');
        END IF;

        -- Foreign key
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint WHERE conname = 'fk_houses_seller_id'
        ) THEN
          ALTER TABLE houses ADD CONSTRAINT fk_houses_seller_id
            FOREIGN KEY ("sellerId") REFERENCES users(id) ON DELETE RESTRICT;
        END IF;
      END $$;
    `);

    console.log("✅ Constraints configurados correctamente");
  } catch (error) {
    console.error("❌ Error configurando constraints:", error);
    throw error;
  }
};

const setupFullTextSearch = async () => {
  console.log("🔍 Configurando búsqueda full-text...");

  try {
    // Check if GIN index exists
    const [results] = await sequelize.query(`
      SELECT indexname FROM pg_indexes
      WHERE tablename = 'houses' AND indexname = 'idx_houses_address_gin'
    `);

    if ((results as any[]).length === 0) {
      await sequelize.query(`
        CREATE INDEX idx_houses_address_gin
        ON houses USING gin(to_tsvector('english', address))
      `);
      console.log("✅ Índice full-text creado");
    } else {
      console.log("  ℹ️  idx_houses_address_gin ya existe");
    }
  } catch (error) {
    console.error("❌ Error configurando full-text search:", error);
    throw error;
  }
};

const analyzeDatabase = async () => {
  console.log("📈 Analizando base de datos para optimizar queries...");

  try {
    await sequelize.query("ANALYZE users");
    await sequelize.query("ANALYZE houses");
    console.log("✅ Base de datos analizada");
  } catch (error) {
    console.error("⚠️  Error analizando base de datos:", error);
  }
};

export const setupDatabase = async () => {
  console.log("\n🚀 Iniciando setup de base de datos...\n");

  try {
    // Sync models (create tables if they don't exist)
    await sequelize.sync({ alter: false });
    console.log("✅ Tablas sincronizadas\n");

    const queryInterface = sequelize.getQueryInterface();

    // Setup indexes
    await setupIndexes(queryInterface);
    console.log();

    // Setup constraints
    await setupConstraints();
    console.log();

    // Setup full-text search
    await setupFullTextSearch();
    console.log();

    // Analyze database
    await analyzeDatabase();

    console.log("\n✅ Setup de base de datos completado exitosamente\n");
  } catch (error) {
    console.error("\n❌ Error en setup de base de datos:", error);
    throw error;
  }
};

import dotenv from "dotenv";

dotenv.config();

type EnvConfig = {
  port: number;
  db: {
    host: string;
    port: number;
    name: string;
    user: string;
    password: string;
  };
  jwt: {
    secret: string;
    expiresIn: string;
  };
  rateLimit: {
    windowMs: number;
    max: number;
    authMax: number;
  };
};

const getNumber = (value: string | undefined, fallback: number): number => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

const requireEnv = (key: string, fallback?: string): string => {
  const value = process.env[key] ?? fallback;
  if (!value) {
    throw new Error(`Missing env var: ${key}`);
  }
  return value;
};

export const env: EnvConfig = {
  port: getNumber(process.env.PORT, 4000),
  db: {
    host: requireEnv("DB_HOST", "localhost"),
    port: getNumber(process.env.DB_PORT, 5432),
    name: requireEnv("DB_NAME", "real_estate_management"),
    user: requireEnv("DB_USER", "postgres"),
    password: requireEnv("DB_PASSWORD", "postgres")
  },
  jwt: {
    secret: requireEnv("JWT_SECRET"),
    expiresIn: requireEnv("JWT_EXPIRES_IN", "1d")
  },
  rateLimit: {
    windowMs: getNumber(process.env.RATE_LIMIT_WINDOW_MS, 15 * 60 * 1000),
    max: getNumber(process.env.RATE_LIMIT_MAX, 100),
    authMax: getNumber(process.env.RATE_LIMIT_AUTH_MAX, 20)
  }
};

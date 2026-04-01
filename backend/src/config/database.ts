// src/config/database.ts

import { Sequelize, Options } from 'sequelize';
import dotenv from 'dotenv';

// Always call dotenv.config() at the start
dotenv.config();

const isProduction = process.env.NODE_ENV === 'production';
const dbUrl = process.env.DATABASE_URL || process.env.DB_URL;

let sequelize: Sequelize;

const loggingOption = isProduction ? false : console.log;

if (dbUrl && dbUrl.startsWith('postgres')) {
  // Production or PostgreSQL URL provided
  sequelize = new Sequelize(dbUrl, {
    dialect: 'postgres',
    logging: loggingOption,
    dialectOptions: {
      ssl: isProduction
        ? {
            require: true,
            rejectUnauthorized: false,
          }
        : false,
    },
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  });
} else if (process.env.DB_HOST && process.env.DB_NAME && !dbUrl?.startsWith('sqlite')) {
  // Individual Postgres parameters (only if DB_URL is not sqlite)
  sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER || 'postgres',
    process.env.DB_PASS || '',
    {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 5432,
      dialect: 'postgres',
      logging: loggingOption,
      dialectOptions: {
        ssl: isProduction
          ? {
              require: true,
              rejectUnauthorized: false,
            }
          : false,
      },
      pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000,
      },
    }
  );
} else {
  // Local Development: SQLite
  let storage = './database.sqlite';
  if (dbUrl?.startsWith('sqlite:')) {
    storage = dbUrl.replace('sqlite:', '');
  }

  // Handle sqlite::memory: correctly
  if (storage === ':memory:' || storage === '') {
    sequelize = new Sequelize('sqlite::memory:', {
      logging: loggingOption,
    });
  } else {
    sequelize = new Sequelize({
      dialect: 'sqlite',
      storage: storage,
      logging: loggingOption,
    });
  }
}

export { sequelize };

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully.');

    // Only sync in non-production environments to avoid accidental data loss
    if (!isProduction) {
      await sequelize.sync({ alter: true });
      console.log('🛠️ Models synced (development only).');
    } else {
      console.log('🚀 Production mode: using migrations.');
    }

  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }
};
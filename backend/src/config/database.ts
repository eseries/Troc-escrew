// src/config/db.ts

import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

// Use DB_URL for both SQLite (dev) and PostgreSQL (prod)
const dbUrl = process.env.DB_URL || 'sqlite::memory:';

// Detect environment
const isSqlite = dbUrl.startsWith('sqlite:');
const isProduction = process.env.NODE_ENV === 'production';

// Initialize Sequelize
export const sequelize = new Sequelize(dbUrl, {
  dialect: isSqlite ? 'sqlite' : 'postgres',
  logging: !isProduction, // enable logs only in development

  dialectOptions: isSqlite
    ? {}
    : {
        ssl: isProduction
          ? {
              require: true,
              rejectUnauthorized: false,
            }
          : false,
      },
});

// Connect to DB
export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully.');

    if (!isProduction) {
      // DEV ONLY: auto sync models
      await sequelize.sync({ alter: true });
      console.log('🛠️ Models synced (development only).');
    } else {
      // PRODUCTION: use migrations instead
      console.log('🚀 Production mode: skipping sync, using migrations.');
    }

  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1); // crash app in production if DB fails
  }
};
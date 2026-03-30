# TROC-Escrew Backend

Backend service for the TROC-Escrew application.

## 🚀 Automation & Features

This backend is equipped with several automation tools:

- **Database Migrations**: Structured schema changes using Sequelize CLI.
- **Database Seeding**: Automated initial data population for development.
- **Automated Testing**: Integration tests using Vitest and Supertest.
- **CI/CD**: GitHub Actions workflow to run tests on every push.
- **Setup Script**: A one-stop script to initialize your environment.

## 🛠 Setup

### Prerequisites
- Node.js (v20 or v22 recommended)
- SQLite (for dev/testing) or PostgreSQL (for production)

### Quick Start
Run the setup script from the root of the backend folder:
```bash
chmod +x setup.sh
./setup.sh
```

## 📜 Scripts

- `npm run dev`: Start development server with Nodemon.
- `npm run build`: Compile TypeScript to JavaScript.
- `npm start`: Start compiled production server.
- `npm test`: Run automated tests with Vitest.
- `npm run db:migrate`: Run database migrations.
- `npm run db:seed:all`: Seed the database with demo data.

## 🧪 Testing

Tests are located in `src/**/*.test.ts`. To run them:
```bash
npm test
```

## 🏗 CI/CD

The project includes a GitHub Action workflow in `.github/workflows/backend-ci.yml` that automatically runs tests on every push and pull request.

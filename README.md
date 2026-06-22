# Shift Management Console

A facility-facing shift management seed with a Kotlin/Spring Boot API and a Next.js console.

## Stack

- **Backend:** Kotlin 2.2, Spring Boot 3.5, Spring Data JPA, MySQL 8, Flyway
- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn/ui primitives

## Quick start

### 1. Start MySQL

```bash
docker compose up -d
```

### 2. Run the backend

```bash
cd backend
./gradlew bootRun
```

The API listens on `http://localhost:8080`. Flyway applies migrations and seeds units plus ~12 open shifts on startup.

**Schema changes:** `V1__init.sql` is edited in place during early development. After pulling schema changes, reset the database before restarting the backend:

```bash
docker compose down -v
docker compose up -d
```

### 3. Run the frontend

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

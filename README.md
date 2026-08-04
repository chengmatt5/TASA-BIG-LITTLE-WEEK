TasaTime

Monorepo scaffold: React frontend (Vite) + Node/Express backend + PostgreSQL + JWT auth.

Setup (local):
1. Copy .env.example to .env in ./backend and set DATABASE_URL and JWT_SECRET.
2. Run Postgres and import ./backend/schema.sql (psql $DATABASE_URL -f schema.sql).
3. From ./backend: npm install && npm run dev
4. From ./frontend: npm install && npm run dev

This scaffold provides starter auth endpoints and a minimal React app. Extend models and UI next.
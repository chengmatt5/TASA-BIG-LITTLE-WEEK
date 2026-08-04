TasaTime deployment guide

Overview
- Frontend: deploy to Vercel (recommended) using the frontend folder (Vite build -> dist)
- Backend: deploy to Render as a Docker web service. Use the provided backend/Dockerfile.
- Database: use Render Postgres (render.yaml includes an example) or another managed Postgres.

Vercel (frontend)
1. In Vercel, create a new project and import this GitHub repo.
2. Set the root to the "frontend" folder.
3. Build command: npm run build
4. Output directory: dist
5. Add environment variables if needed (for example, REACT_APP_API_URL) or use runtime rewrites to point to the Render backend.

Render (backend + Postgres)
1. In Render, create a new Web Service and connect the repo/branch (chengmatt5-tasatime-app).
2. Choose Docker as the environment and use backend/Dockerfile (the Dockerfile is included in backend/).
3. Create a Postgres database (name: tasatime-db) or allow render.yaml to create one.
4. Configure env vars on the Render dashboard:
   - DATABASE_URL => provided by the Postgres instance
   - JWT_SECRET => a strong random string
5. Deploy and verify logs.

Local notes
- Update backend/.env from .env.example with DATABASE_URL and JWT_SECRET
- Import backend/schema.sql into Postgres before running locally: psql $DATABASE_URL -f backend/schema.sql

Security
- Do not commit secrets. Use Render/Vercel environment variables for production secrets.

If you'd like, set up automatic GitHub Actions for DB migrations or add a Render deploy trigger. I can also prepare GitHub Action workflows for CI and automated migrations.
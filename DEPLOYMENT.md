TasaTime deployment checklist and UI steps

Quick checklist (clipboard-ready)
- Add GitHub repo secrets (Settings → Secrets → Actions):
  - VERCEL_TOKEN
  - VERCEL_ORG_ID
  - VERCEL_PROJECT_ID
  - RENDER_API_KEY
  - RENDER_SERVICE_ID
  - DATABASE_URL (optional; for smoke-test workflow)
  - API_URL (optional; for smoke-test workflow)
- In Vercel: import repo, set root to "frontend", build: `npm run build`, output: `dist`, add VITE_API_URL
- In Render: create Postgres service and Web Service (Docker) using backend/Dockerfile; set DATABASE_URL and JWT_SECRET
- Trigger GitHub Actions: push to branch `chengmatt5-tasatime-app` or run workflows manually

Vercel step-by-step
1. Sign in to Vercel and click "New Project" → Import Git Repository.
2. For Project Settings, set "Root Directory" to `frontend`.
3. Build Command: `npm run build`.
4. Output Directory: `dist`.
5. In Vercel Dashboard → Settings → Environment Variables, add:
   - VITE_API_URL = https://<your-render-backend-url>
6. Deploy the project (production or preview).

Render step-by-step
1. Sign in to Render and create a new Postgres database (name: tasatime-db).
2. Create a new Web Service → Connect GitHub repo, branch `chengmatt5-tasatime-app`.
3. Select "Docker" and set Dockerfile path: `backend/Dockerfile`.
4. In Service → Environment, set:
   - DATABASE_URL = (Render-provided connection string)
   - JWT_SECRET = (generate a strong secret, e.g., `y8Jz2Wq9FvR5LmN3pS6tB0xKcU4hV1gY7dQe3R4t6X8`)
   - FRONTEND_URL = https://<your-vercel-url>
5. Deploy and watch logs.

Apply DB schema & smoke test (local or in Actions)
- Local command (replace placeholders):
  export DATABASE_URL="postgres://<user>:<pass>@<host>:<port>/<db>?sslmode=require"
  psql "$DATABASE_URL" -f backend/schema.sql
- Run the helper script (applies schema, waits for API /health, posts test user):
  DATABASE_URL="$DATABASE_URL" API_URL="https://<your-render-backend-url>" ./backend/scripts/run_schema_and_test.sh

GitHub Actions (already added)
- `.github/workflows/deploy-frontend.yml`: builds frontend and deploys to Vercel. Requires VERCEL_* secrets.
- `.github/workflows/deploy-backend.yml`: triggers a Render deploy via the Render API. Requires RENDER_API_KEY and RENDER_SERVICE_ID.
- `.github/workflows/smoke-test.yml`: runs the schema + smoke test script using DATABASE_URL and API_URL secrets.

Triggering deployment
1. Add required secrets to GitHub (Settings → Secrets → Actions).
2. Push commits to branch `chengmatt5-tasatime-app` or run the workflows manually from the Actions tab.

Post-deploy verification
- Visit: https://<your-vercel-url> and register a user from the UI.
- Verify backend health: GET https://<your-render-backend-url>/health
- If registration fails, check Render logs (Service → Events & Logs) and the GitHub Actions run logs.

Notes & next steps
- Consider adding DB migrations (Flyway/Knex/TypeORM) instead of raw schema.sql for production.
- Add input validation, rate limiting, and tests before public launch.

If you want, I can prepare the exact secret values to paste and then trigger the Actions once you add them. Copy any commands above and paste into your terminal or CI as needed.
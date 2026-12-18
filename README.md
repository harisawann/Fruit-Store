# Fruit Store

Production fruit e-commerce platform: Next.js frontend, ASP.NET Core API, SQL Server.

```
frontend/   Next.js (TypeScript, Tailwind) - customer site and admin dashboard
backend/    ASP.NET Core modular monolith (Domain, Application, Infrastructure, API, Tests)
docs/       Requirements, architecture, progress log and the other project documents
```

## Run locally (development)

1. Backend (first terminal):
   `dotnet run --project backend/src/FruitStore.API`  - listens on http://localhost:5080
2. Frontend (second terminal):
   `cd frontend`, then `npm run dev` - http://localhost:3000

The connection string lives in .NET user-secrets (`ConnectionStrings:FruitStoreDb`), not in the repository.
Frontend settings live in `frontend/.env.local` (copy from `frontend/.env.example`).

Business name, domain, contact details and similar values are configuration, never hardcoded.
See `docs/DEVELOPMENT-PROGRESS.md` for the current phase and `docs/ARCHITECTURE.md` for conventions.
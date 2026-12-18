# Frontend

Next.js (App Router) + TypeScript + Tailwind. Copy `.env.example` to `.env.local` before running.

- `npm run dev`   development server (http://localhost:3000)
- `npm run lint`  ESLint
- `npm run build` production build

`/api/v1/*` is proxied to the backend (`API_BASE_URL`) so authentication cookies stay first-party.
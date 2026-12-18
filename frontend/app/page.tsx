import { Suspense } from "react";
import { connection } from "next/server";
import { getApiHealth } from "@/services/health";

async function ApiStatus() {
  await connection(); // always evaluate per request, never at build time
  const result = await getApiHealth();
  const ok = result.reachable && result.data?.status === "healthy";

  return (
    <section className="rounded border p-4">
      <h2 className="font-semibold">Backend connection</h2>
      <p>API: {result.reachable ? "reachable" : "not reachable"}</p>
      <p>Database: {result.data?.database ?? "unknown"}</p>
      <p className={ok ? "text-green-700" : "text-red-700"}>
        {ok ? "Everything is connected." : (result.error ?? "A dependency is unavailable.")}
      </p>
    </section>
  );
}

export default function Home() {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME ?? "(site name not configured)";
  return (
    <main className="mx-auto max-w-xl space-y-4 p-8">
      <h1 className="text-2xl font-bold">{siteName}</h1>
      <p>Phase 1 setup check. The real storefront is built from Phase 2 onwards.</p>
      <Suspense fallback={<p>Checking backend...</p>}>
        <ApiStatus />
      </Suspense>
    </main>
  );
}
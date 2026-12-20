import { connection } from "next/server";
import { getApiHealth } from "@/services/health";

/** Development-only backend connectivity check (from Phase 1). Hidden in production builds. */
export async function ApiStatus() {
  await connection(); // evaluate per request, never at build time
  const result = await getApiHealth();
  const ok = result.reachable && result.data?.status === "healthy";

  return (
    <section className="rounded-xl border border-line bg-paper p-4" aria-label="Backend connection">
      <h2 className="mb-1 font-sans text-base font-semibold">Backend connection (development)</h2>
      <p>API: {result.reachable ? "reachable" : "not reachable"}</p>
      <p>Database: {result.data?.database ?? "unknown"}</p>
      <p className={ok ? "font-medium text-success" : "font-medium text-danger"}>
        {ok ? "Everything is connected." : (result.error ?? "A dependency is unavailable.")}
      </p>
    </section>
  );
}

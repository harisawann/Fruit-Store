import type { ApiHealth, ApiHealthResult } from "@/types/health";

/** Server-side call to the backend health endpoint (Phase 1 connectivity check). */
export async function getApiHealth(): Promise<ApiHealthResult> {
  const apiBase = process.env.API_BASE_URL;
  if (!apiBase) {
    return { reachable: false, error: "API_BASE_URL is not configured." };
  }
  try {
    const res = await fetch(`${apiBase}/api/v1/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    // 200 = healthy, 503 = API up but a dependency (database) is down. Both return JSON.
    const data = (await res.json()) as ApiHealth;
    return { reachable: true, data };
  } catch {
    return { reachable: false, error: "The API could not be reached." };
  }
}
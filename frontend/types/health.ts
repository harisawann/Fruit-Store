export interface ApiHealth {
  status: "healthy" | "degraded";
  environment: string;
  database: "connected" | "unreachable";
  timestampUtc: string;
}

export interface ApiHealthResult {
  reachable: boolean;
  data?: ApiHealth;
  error?: string;
}
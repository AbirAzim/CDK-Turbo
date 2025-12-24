export function isOriginAllowed(origin: string): boolean {
  const allowedOrigins = process.env.CORS_ORIGINS?.split(",").map((o) => o.trim()) || [];
  return allowedOrigins.includes(origin) || allowedOrigins.includes("*");
}


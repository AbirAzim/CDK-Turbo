import * as cdk from "aws-cdk-lib";
import { config } from "dotenv";
import { resolve } from "path";

/**
 * Get environment variables for Lambda function from .env.{stage} file
 */
export const getDefaultEnvironmentVariables = (
  stack: cdk.Stack,
  stage: string = "dev",
): Record<string, string> => {
  const envPath = resolve(__dirname, "..", "..", "..", `.env.${stage}`);
  const envConfig = config({ path: envPath });
  const envFileVars = envConfig.parsed || {};

  const envVars: Record<string, string> = {};

  for (const [key, value] of Object.entries(envFileVars)) {
    if (key.startsWith("_")) {
      continue;
    }

    if (typeof value === "string" && value.trim() !== "") {
      envVars[key] = value.trim();
    }
  }

  return envVars;
};

/**
 * Get CORS origins from environment
 */
export const getCorsOrigins = (stage: string = "dev"): string[] => {
  const envPath = resolve(__dirname, "..", "..", "..", `.env.${stage}`);
  const envConfig = config({ path: envPath });
  const corsOrigins = envConfig.parsed?.CORS_ORIGINS;

  if (corsOrigins) {
    return corsOrigins
      .split(",")
      .map((url: string) => url.trim())
      .filter((url: string) => url.length > 0);
  }

  // Default origins
  if (stage === "prod" || stage === "production") {
    return ["https://api.simple-task-app.com"];
  }

  return [
    "http://localhost:3000",
    "http://localhost:5173",
    "http://localhost:4000",
  ];
};


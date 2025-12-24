import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
  Context,
  Handler,
} from "aws-lambda";
import { createYoga } from "graphql-yoga";
import "reflect-metadata";
import { createSchema } from "./schema";
import { getContextFromToken } from "./utils/auth";
import { isOriginAllowed } from "./utils/cors";
import type { AppContext } from "./types";

let yoga: any;

const bootstrap = async () => {
  const schema = await createSchema();

  const yogaInstance = createYoga({
    schema,
    graphiql: false,
    maskedErrors: true,
    graphqlEndpoint: "/graphql",
    healthCheckEndpoint: "/health",
    landingPage: false,
    context: async ({ request }): Promise<AppContext> => {
      const authHeader = request.headers.get("authorization");
      const token = authHeader?.replace("Bearer ", "");
      return getContextFromToken(token);
    },
  });

  return yogaInstance;
};

export const handler: Handler<
  APIGatewayProxyEvent,
  APIGatewayProxyResult
> = async (
  event: APIGatewayProxyEvent,
  lambdaContext: Context
): Promise<APIGatewayProxyResult> => {
  try {
    // Handle OPTIONS requests (CORS preflight)
    if (event.httpMethod === "OPTIONS") {
      const origin = event.headers?.Origin || event.headers?.origin || null;
      const headers: Record<string, string> = {};

      if (origin && isOriginAllowed(origin)) {
        headers["access-control-allow-origin"] = origin;
        headers["access-control-allow-credentials"] = "true";
        headers["access-control-allow-methods"] = "GET, POST, OPTIONS, DELETE";
        headers["access-control-allow-headers"] =
          "Content-Type, Authorization, X-Requested-With, X-Amz-Date, X-Api-Key, X-Amz-Security-Token";
        headers["access-control-max-age"] = "86400";
      }

      return {
        statusCode: 200,
        headers,
        body: "",
        isBase64Encoded: false,
      };
    }

    if (!yoga) {
      console.log("[Lambda] Bootstrapping GraphQL Yoga...");
      yoga = await bootstrap();
      console.log("[Lambda] GraphQL Yoga bootstrapped successfully");
    }

    const path = event.requestContext?.path || event.path || "/graphql";
    const queryString = event.queryStringParameters
      ? `?${new URLSearchParams(event.queryStringParameters as any).toString()}`
      : "";
    const url = `https://${event.requestContext?.domainName || "localhost"}${path}${queryString}`;

    const request = new Request(url, {
      method: event.httpMethod,
      headers: new Headers(event.headers as any),
      body: event.body ? (event.isBase64Encoded ? Buffer.from(event.body, "base64").toString() : event.body) : undefined,
    });

    const response = await yoga.fetch(request);
    const body = await response.text();
    const responseHeaders: Record<string, string> = {};

    response.headers.forEach((value: string, key: string) => {
      responseHeaders[key] = value;
    });

    // Add CORS headers
    const origin = event.headers?.Origin || event.headers?.origin || null;
    if (origin && isOriginAllowed(origin)) {
      responseHeaders["access-control-allow-origin"] = origin;
      responseHeaders["access-control-allow-credentials"] = "true";
    }

    return {
      statusCode: response.status,
      headers: responseHeaders,
      body,
      isBase64Encoded: false,
    };
  } catch (error: any) {
    console.error("[Lambda] Error:", error);
    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        error: "Internal server error",
        message: error.message,
      }),
      isBase64Encoded: false,
    };
  }
};


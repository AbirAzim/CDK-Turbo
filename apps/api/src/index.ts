// Local development server (not used in Lambda)
import { createYoga } from "graphql-yoga";
import "reflect-metadata";
import { createSchema } from "./schema";
import { getContextFromToken } from "./utils/auth";
import type { AppContext } from "./types";

async function main() {
  const schema = await createSchema();

  const yoga = createYoga({
    schema,
    graphiql: true,
    graphqlEndpoint: "/graphql",
    healthCheckEndpoint: "/health",
    context: async ({ request }): Promise<AppContext> => {
      const authHeader = request.headers.get("authorization");
      const token = authHeader?.replace("Bearer ", "");
      return getContextFromToken(token);
    },
  });

  const port = process.env.PORT || 4000;
  const server = Bun.serve({
    port,
    fetch: yoga.fetch,
  });

  console.log(`🚀 Server is running on http://localhost:${port}/graphql`);
}

main().catch(console.error);


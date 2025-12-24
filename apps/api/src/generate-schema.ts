// Generate GraphQL schema file
import { printSchema } from "graphql";
import { createSchema } from "./schema";
import { writeFileSync } from "fs";
import { join } from "path";

async function generate() {
  const schema = await createSchema();
  const schemaString = printSchema(schema);
  const outputPath = join(process.cwd(), "schema.graphql");
  writeFileSync(outputPath, schemaString);
  console.log(`✅ GraphQL schema generated at ${outputPath}`);
}

generate().catch(console.error);


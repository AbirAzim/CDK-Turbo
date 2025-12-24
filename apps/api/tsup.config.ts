import { cpSync, existsSync, mkdirSync, readdirSync } from "fs";
import { join } from "path";
import type { Options } from "tsup";

/**
 * Copy Prisma query engine binaries to dist folder for Lambda deployment
 */
async function copyPrismaBinaries() {
  const distDir = join(process.cwd(), "dist");
  const nodeModulesDir = join(process.cwd(), "..", "..", "node_modules");

  const prismaClientPath = join(nodeModulesDir, ".prisma", "client");
  const prismaPackagePath = join(nodeModulesDir, "@prisma", "client");

  const distNodeModules = join(distDir, "node_modules");
  if (!existsSync(distNodeModules)) {
    mkdirSync(distNodeModules, { recursive: true });
  }

  // Copy .prisma/client directory
  if (existsSync(prismaClientPath)) {
    const distPrismaClientDir = join(distNodeModules, ".prisma", "client");
    if (!existsSync(join(distNodeModules, ".prisma"))) {
      mkdirSync(join(distNodeModules, ".prisma"), { recursive: true });
    }
    try {
      cpSync(prismaClientPath, distPrismaClientDir, { recursive: true });
      console.log("✅ Copied .prisma/client directory");
    } catch (error: any) {
      console.error("❌ Failed to copy .prisma/client:", error.message);
    }
  }

  // Copy @prisma/client package
  if (existsSync(prismaPackagePath)) {
    const distPrismaPackageDir = join(distNodeModules, "@prisma");
    if (!existsSync(distPrismaPackageDir)) {
      mkdirSync(distPrismaPackageDir, { recursive: true });
    }
    try {
      const destPath = join(distPrismaPackageDir, "client");
      mkdirSync(destPath, { recursive: true });
      const files = readdirSync(prismaPackagePath);
      for (const file of files) {
        if (file === "node_modules") continue;
        const sourcePath = join(prismaPackagePath, file);
        const destFilePath = join(destPath, file);
        cpSync(sourcePath, destFilePath, { recursive: true });
      }
      console.log("✅ Copied @prisma/client package");
    } catch (error: any) {
      console.error("❌ Failed to copy @prisma/client:", error.message);
    }
  }
}

export const tsup: Options = {
  platform: "node",
  bundle: true,
  skipNodeModulesBundle: false,
  format: ["cjs"],
  entry: ["src/lambda.ts"],
  outDir: "dist",
  outExtension({ format }) {
    return { js: ".js" };
  },
  external: ["aws-sdk", "@prisma/client"],
  sourcemap: true,
  minify: false,
  noExternal: [/^@simple-task-app\//, /^reflect-metadata$/, /^type-graphql$/],
  onSuccess: copyPrismaBinaries,
};


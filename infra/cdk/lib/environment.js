"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCorsOrigins = exports.getDefaultEnvironmentVariables = void 0;
const dotenv_1 = require("dotenv");
const path_1 = require("path");
/**
 * Get environment variables for Lambda function from .env.{stage} file
 */
const getDefaultEnvironmentVariables = (stack, stage = "dev") => {
    const envPath = (0, path_1.resolve)(__dirname, "..", "..", "..", `.env.${stage}`);
    const envConfig = (0, dotenv_1.config)({ path: envPath });
    const envFileVars = envConfig.parsed || {};
    const envVars = {};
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
exports.getDefaultEnvironmentVariables = getDefaultEnvironmentVariables;
/**
 * Get CORS origins from environment
 */
const getCorsOrigins = (stage = "dev") => {
    const envPath = (0, path_1.resolve)(__dirname, "..", "..", "..", `.env.${stage}`);
    const envConfig = (0, dotenv_1.config)({ path: envPath });
    const corsOrigins = envConfig.parsed?.CORS_ORIGINS;
    if (corsOrigins) {
        return corsOrigins
            .split(",")
            .map((url) => url.trim())
            .filter((url) => url.length > 0);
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
exports.getCorsOrigins = getCorsOrigins;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZW52aXJvbm1lbnQuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJlbnZpcm9ubWVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFDQSxtQ0FBZ0M7QUFDaEMsK0JBQStCO0FBRS9COztHQUVHO0FBQ0ksTUFBTSw4QkFBOEIsR0FBRyxDQUM1QyxLQUFnQixFQUNoQixRQUFnQixLQUFLLEVBQ0csRUFBRTtJQUMxQixNQUFNLE9BQU8sR0FBRyxJQUFBLGNBQU8sRUFBQyxTQUFTLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsUUFBUSxLQUFLLEVBQUUsQ0FBQyxDQUFDO0lBQ3RFLE1BQU0sU0FBUyxHQUFHLElBQUEsZUFBTSxFQUFDLEVBQUUsSUFBSSxFQUFFLE9BQU8sRUFBRSxDQUFDLENBQUM7SUFDNUMsTUFBTSxXQUFXLEdBQUcsU0FBUyxDQUFDLE1BQU0sSUFBSSxFQUFFLENBQUM7SUFFM0MsTUFBTSxPQUFPLEdBQTJCLEVBQUUsQ0FBQztJQUUzQyxLQUFLLE1BQU0sQ0FBQyxHQUFHLEVBQUUsS0FBSyxDQUFDLElBQUksTUFBTSxDQUFDLE9BQU8sQ0FBQyxXQUFXLENBQUMsRUFBRSxDQUFDO1FBQ3ZELElBQUksR0FBRyxDQUFDLFVBQVUsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDO1lBQ3hCLFNBQVM7UUFDWCxDQUFDO1FBRUQsSUFBSSxPQUFPLEtBQUssS0FBSyxRQUFRLElBQUksS0FBSyxDQUFDLElBQUksRUFBRSxLQUFLLEVBQUUsRUFBRSxDQUFDO1lBQ3JELE9BQU8sQ0FBQyxHQUFHLENBQUMsR0FBRyxLQUFLLENBQUMsSUFBSSxFQUFFLENBQUM7UUFDOUIsQ0FBQztJQUNILENBQUM7SUFFRCxPQUFPLE9BQU8sQ0FBQztBQUNqQixDQUFDLENBQUM7QUFyQlcsUUFBQSw4QkFBOEIsa0NBcUJ6QztBQUVGOztHQUVHO0FBQ0ksTUFBTSxjQUFjLEdBQUcsQ0FBQyxRQUFnQixLQUFLLEVBQVksRUFBRTtJQUNoRSxNQUFNLE9BQU8sR0FBRyxJQUFBLGNBQU8sRUFBQyxTQUFTLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsUUFBUSxLQUFLLEVBQUUsQ0FBQyxDQUFDO0lBQ3RFLE1BQU0sU0FBUyxHQUFHLElBQUEsZUFBTSxFQUFDLEVBQUUsSUFBSSxFQUFFLE9BQU8sRUFBRSxDQUFDLENBQUM7SUFDNUMsTUFBTSxXQUFXLEdBQUcsU0FBUyxDQUFDLE1BQU0sRUFBRSxZQUFZLENBQUM7SUFFbkQsSUFBSSxXQUFXLEVBQUUsQ0FBQztRQUNoQixPQUFPLFdBQVc7YUFDZixLQUFLLENBQUMsR0FBRyxDQUFDO2FBQ1YsR0FBRyxDQUFDLENBQUMsR0FBVyxFQUFFLEVBQUUsQ0FBQyxHQUFHLENBQUMsSUFBSSxFQUFFLENBQUM7YUFDaEMsTUFBTSxDQUFDLENBQUMsR0FBVyxFQUFFLEVBQUUsQ0FBQyxHQUFHLENBQUMsTUFBTSxHQUFHLENBQUMsQ0FBQyxDQUFDO0lBQzdDLENBQUM7SUFFRCxrQkFBa0I7SUFDbEIsSUFBSSxLQUFLLEtBQUssTUFBTSxJQUFJLEtBQUssS0FBSyxZQUFZLEVBQUUsQ0FBQztRQUMvQyxPQUFPLENBQUMsaUNBQWlDLENBQUMsQ0FBQztJQUM3QyxDQUFDO0lBRUQsT0FBTztRQUNMLHVCQUF1QjtRQUN2Qix1QkFBdUI7UUFDdkIsdUJBQXVCO0tBQ3hCLENBQUM7QUFDSixDQUFDLENBQUM7QUF0QlcsUUFBQSxjQUFjLGtCQXNCekIiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgKiBhcyBjZGsgZnJvbSBcImF3cy1jZGstbGliXCI7XG5pbXBvcnQgeyBjb25maWcgfSBmcm9tIFwiZG90ZW52XCI7XG5pbXBvcnQgeyByZXNvbHZlIH0gZnJvbSBcInBhdGhcIjtcblxuLyoqXG4gKiBHZXQgZW52aXJvbm1lbnQgdmFyaWFibGVzIGZvciBMYW1iZGEgZnVuY3Rpb24gZnJvbSAuZW52LntzdGFnZX0gZmlsZVxuICovXG5leHBvcnQgY29uc3QgZ2V0RGVmYXVsdEVudmlyb25tZW50VmFyaWFibGVzID0gKFxuICBzdGFjazogY2RrLlN0YWNrLFxuICBzdGFnZTogc3RyaW5nID0gXCJkZXZcIixcbik6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPT4ge1xuICBjb25zdCBlbnZQYXRoID0gcmVzb2x2ZShfX2Rpcm5hbWUsIFwiLi5cIiwgXCIuLlwiLCBcIi4uXCIsIGAuZW52LiR7c3RhZ2V9YCk7XG4gIGNvbnN0IGVudkNvbmZpZyA9IGNvbmZpZyh7IHBhdGg6IGVudlBhdGggfSk7XG4gIGNvbnN0IGVudkZpbGVWYXJzID0gZW52Q29uZmlnLnBhcnNlZCB8fCB7fTtcblxuICBjb25zdCBlbnZWYXJzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge307XG5cbiAgZm9yIChjb25zdCBba2V5LCB2YWx1ZV0gb2YgT2JqZWN0LmVudHJpZXMoZW52RmlsZVZhcnMpKSB7XG4gICAgaWYgKGtleS5zdGFydHNXaXRoKFwiX1wiKSkge1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gXCJzdHJpbmdcIiAmJiB2YWx1ZS50cmltKCkgIT09IFwiXCIpIHtcbiAgICAgIGVudlZhcnNba2V5XSA9IHZhbHVlLnRyaW0oKTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gZW52VmFycztcbn07XG5cbi8qKlxuICogR2V0IENPUlMgb3JpZ2lucyBmcm9tIGVudmlyb25tZW50XG4gKi9cbmV4cG9ydCBjb25zdCBnZXRDb3JzT3JpZ2lucyA9IChzdGFnZTogc3RyaW5nID0gXCJkZXZcIik6IHN0cmluZ1tdID0+IHtcbiAgY29uc3QgZW52UGF0aCA9IHJlc29sdmUoX19kaXJuYW1lLCBcIi4uXCIsIFwiLi5cIiwgXCIuLlwiLCBgLmVudi4ke3N0YWdlfWApO1xuICBjb25zdCBlbnZDb25maWcgPSBjb25maWcoeyBwYXRoOiBlbnZQYXRoIH0pO1xuICBjb25zdCBjb3JzT3JpZ2lucyA9IGVudkNvbmZpZy5wYXJzZWQ/LkNPUlNfT1JJR0lOUztcblxuICBpZiAoY29yc09yaWdpbnMpIHtcbiAgICByZXR1cm4gY29yc09yaWdpbnNcbiAgICAgIC5zcGxpdChcIixcIilcbiAgICAgIC5tYXAoKHVybDogc3RyaW5nKSA9PiB1cmwudHJpbSgpKVxuICAgICAgLmZpbHRlcigodXJsOiBzdHJpbmcpID0+IHVybC5sZW5ndGggPiAwKTtcbiAgfVxuXG4gIC8vIERlZmF1bHQgb3JpZ2luc1xuICBpZiAoc3RhZ2UgPT09IFwicHJvZFwiIHx8IHN0YWdlID09PSBcInByb2R1Y3Rpb25cIikge1xuICAgIHJldHVybiBbXCJodHRwczovL2FwaS5zaW1wbGUtdGFzay1hcHAuY29tXCJdO1xuICB9XG5cbiAgcmV0dXJuIFtcbiAgICBcImh0dHA6Ly9sb2NhbGhvc3Q6MzAwMFwiLFxuICAgIFwiaHR0cDovL2xvY2FsaG9zdDo1MTczXCIsXG4gICAgXCJodHRwOi8vbG9jYWxob3N0OjQwMDBcIixcbiAgXTtcbn07XG5cbiJdfQ==
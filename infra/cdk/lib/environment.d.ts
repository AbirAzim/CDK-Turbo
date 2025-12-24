import * as cdk from "aws-cdk-lib";
/**
 * Get environment variables for Lambda function from .env.{stage} file
 */
export declare const getDefaultEnvironmentVariables: (stack: cdk.Stack, stage?: string) => Record<string, string>;
/**
 * Get CORS origins from environment
 */
export declare const getCorsOrigins: (stage?: string) => string[];

import * as cdk from "aws-cdk-lib";
import * as apigateway from "aws-cdk-lib/aws-apigateway";
import * as iam from "aws-cdk-lib/aws-iam";
import * as lambda from "aws-cdk-lib/aws-lambda";
import { Construct } from "constructs";
import { resolve } from "path";
import { getCorsOrigins, getDefaultEnvironmentVariables } from "./environment";

export interface InfraStackProps extends cdk.StackProps {
  stage?: string;
}

export class InfraStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: InfraStackProps) {
    super(scope, id, props);

    const stage = props?.stage || "dev";

    // Create Lambda function
    const graphqlLambda = new lambda.Function(this, "GraphQLLambda", {
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: "lambda.handler",
      code: lambda.Code.fromAsset(
        resolve(__dirname, "..", "..", "..", "apps", "api", "dist"),
        {
          exclude: ["*.map", "*.test.js", "*.spec.js", "*.d.ts"],
        },
      ),
      memorySize: 1024,
      timeout: cdk.Duration.seconds(30),
      environment: {
        ...getDefaultEnvironmentVariables(this, stage),
      },
      description: `GraphQL API Lambda function for Simple Task App (${stage})`,
    });

    // Grant Lambda permissions for Secrets Manager (if needed)
    graphqlLambda.addToRolePolicy(
      new iam.PolicyStatement({
        effect: iam.Effect.ALLOW,
        actions: ["secretsmanager:GetSecretValue"],
        resources: ["*"],
      }),
    );

    // Create API Gateway with LambdaRestApi (proxy integration)
    const api = new apigateway.LambdaRestApi(this, "GraphQLApi", {
      handler: graphqlLambda,
      restApiName: `simple-task-graphql-api-${stage}`,
      description: `GraphQL API for Simple Task App (${stage})`,
      defaultCorsPreflightOptions: {
        allowOrigins: getCorsOrigins(stage),
        allowMethods: ["GET", "POST", "OPTIONS"],
        allowHeaders: [
          "Content-Type",
          "X-Amz-Date",
          "Authorization",
          "X-Api-Key",
          "X-Amz-Security-Token",
        ],
        allowCredentials: true,
        maxAge: cdk.Duration.days(1),
      },
      deployOptions: {
        stageName: stage,
        throttlingRateLimit: 100,
        throttlingBurstLimit: 200,
        metricsEnabled: true,
        loggingLevel: apigateway.MethodLoggingLevel.INFO,
        dataTraceEnabled: true,
      },
    });

    // Output the API Gateway URL
    new cdk.CfnOutput(this, "ApiUrl", {
      value: api.url,
      description: "GraphQL API Gateway URL",
      exportName: `SimpleTaskApiUrl-${stage}`,
    });

    new cdk.CfnOutput(this, "GraphQLEndpoint", {
      value: `${api.url}graphql`,
      description: "GraphQL endpoint URL",
      exportName: `SimpleTaskGraphQLEndpoint-${stage}`,
    });

    new cdk.CfnOutput(this, "HealthEndpoint", {
      value: `${api.url}health`,
      description: "Health check endpoint URL",
      exportName: `SimpleTaskHealthEndpoint-${stage}`,
    });

    new cdk.CfnOutput(this, "LambdaFunctionName", {
      value: graphqlLambda.functionName,
      description: "Lambda function name for monitoring",
      exportName: `SimpleTaskLambdaFunctionName-${stage}`,
    });

    new cdk.CfnOutput(this, "ApiGatewayRestApiId", {
      value: api.restApiId,
      description: "API Gateway REST API ID for monitoring",
      exportName: `SimpleTaskApiGatewayRestApiId-${stage}`,
    });

    this.lambdaFunctionName = graphqlLambda.functionName;
    this.apiGatewayRestApiId = api.restApiId;
  }

  public readonly lambdaFunctionName: string;
  public readonly apiGatewayRestApiId: string;
}


"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.InfraStack = void 0;
const cdk = __importStar(require("aws-cdk-lib"));
const apigateway = __importStar(require("aws-cdk-lib/aws-apigateway"));
const iam = __importStar(require("aws-cdk-lib/aws-iam"));
const lambda = __importStar(require("aws-cdk-lib/aws-lambda"));
const path_1 = require("path");
const environment_1 = require("./environment");
class InfraStack extends cdk.Stack {
    constructor(scope, id, props) {
        super(scope, id, props);
        const stage = props?.stage || "dev";
        // Create Lambda function
        const graphqlLambda = new lambda.Function(this, "GraphQLLambda", {
            runtime: lambda.Runtime.NODEJS_20_X,
            handler: "lambda.handler",
            code: lambda.Code.fromAsset((0, path_1.resolve)(__dirname, "..", "..", "..", "apps", "api", "dist"), {
                exclude: ["*.map", "*.test.js", "*.spec.js", "*.d.ts"],
            }),
            memorySize: 1024,
            timeout: cdk.Duration.seconds(30),
            environment: {
                ...(0, environment_1.getDefaultEnvironmentVariables)(this, stage),
            },
            description: `GraphQL API Lambda function for Simple Task App (${stage})`,
        });
        // Grant Lambda permissions for Secrets Manager (if needed)
        graphqlLambda.addToRolePolicy(new iam.PolicyStatement({
            effect: iam.Effect.ALLOW,
            actions: ["secretsmanager:GetSecretValue"],
            resources: ["*"],
        }));
        // Create API Gateway with LambdaRestApi (proxy integration)
        const api = new apigateway.LambdaRestApi(this, "GraphQLApi", {
            handler: graphqlLambda,
            restApiName: `simple-task-graphql-api-${stage}`,
            description: `GraphQL API for Simple Task App (${stage})`,
            defaultCorsPreflightOptions: {
                allowOrigins: (0, environment_1.getCorsOrigins)(stage),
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
    lambdaFunctionName;
    apiGatewayRestApiId;
}
exports.InfraStack = InfraStack;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5mcmEtc3RhY2suanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJpbmZyYS1zdGFjay50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxpREFBbUM7QUFDbkMsdUVBQXlEO0FBQ3pELHlEQUEyQztBQUMzQywrREFBaUQ7QUFFakQsK0JBQStCO0FBQy9CLCtDQUErRTtBQU0vRSxNQUFhLFVBQVcsU0FBUSxHQUFHLENBQUMsS0FBSztJQUN2QyxZQUFZLEtBQWdCLEVBQUUsRUFBVSxFQUFFLEtBQXVCO1FBQy9ELEtBQUssQ0FBQyxLQUFLLEVBQUUsRUFBRSxFQUFFLEtBQUssQ0FBQyxDQUFDO1FBRXhCLE1BQU0sS0FBSyxHQUFHLEtBQUssRUFBRSxLQUFLLElBQUksS0FBSyxDQUFDO1FBRXBDLHlCQUF5QjtRQUN6QixNQUFNLGFBQWEsR0FBRyxJQUFJLE1BQU0sQ0FBQyxRQUFRLENBQUMsSUFBSSxFQUFFLGVBQWUsRUFBRTtZQUMvRCxPQUFPLEVBQUUsTUFBTSxDQUFDLE9BQU8sQ0FBQyxXQUFXO1lBQ25DLE9BQU8sRUFBRSxnQkFBZ0I7WUFDekIsSUFBSSxFQUFFLE1BQU0sQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUN6QixJQUFBLGNBQU8sRUFBQyxTQUFTLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxJQUFJLEVBQUUsTUFBTSxFQUFFLEtBQUssRUFBRSxNQUFNLENBQUMsRUFDM0Q7Z0JBQ0UsT0FBTyxFQUFFLENBQUMsT0FBTyxFQUFFLFdBQVcsRUFBRSxXQUFXLEVBQUUsUUFBUSxDQUFDO2FBQ3ZELENBQ0Y7WUFDRCxVQUFVLEVBQUUsSUFBSTtZQUNoQixPQUFPLEVBQUUsR0FBRyxDQUFDLFFBQVEsQ0FBQyxPQUFPLENBQUMsRUFBRSxDQUFDO1lBQ2pDLFdBQVcsRUFBRTtnQkFDWCxHQUFHLElBQUEsNENBQThCLEVBQUMsSUFBSSxFQUFFLEtBQUssQ0FBQzthQUMvQztZQUNELFdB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QUMzQixtQkFBbUIsQ0FBUztDQUM3QztBQWxHRCxnQ0FrR0MiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgKiBhcyBjZGsgZnJvbSBcImF3cy1jZGstbGliXCI7XG5pbXBvcnQgKiBhcyBhcGlnYXRld2F5IGZyb20gXCJhd3MtY2RrLWxpYi9hd3MtYXBpZ2F0ZXdheVwiO1xuaW1wb3J0ICogYXMgaWFtIGZyb20gXCJhd3MtY2RrLWxpYi9hd3MtaWFtXCI7XG5pbXBvcnQgKiBhcyBsYW1iZGEgZnJvbSBcImF3cy1jZGstbGliL2F3cy1sYW1iZGFcIjtcbmltcG9ydCB7IENvbnN0cnVjdCB9IGZyb20gXCJjb25zdHJ1Y3RzXCI7XG5pbXBvcnQgeyByZXNvbHZlIH0gZnJvbSBcInBhdGhcIjtcbmltcG9ydCB7IGdldENvcnNPcmlnaW5zLCBnZXREZWZhdWx0RW52aXJvbm1lbnRWYXJpYWJsZXMgfSBmcm9tIFwiLi9lbnZpcm9ubWVudFwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIEluZnJhU3RhY2tQcm9wcyBleHRlbmRzIGNkay5TdGFja1Byb3BzIHtcbiAgc3RhZ2U/OiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjbGFzcyBJbmZyYVN0YWNrIGV4dGVuZHMgY2RrLlN0YWNrIHtcbiAgY29uc3RydWN0b3Ioc2NvcGU6IENvbnN0cnVjdCwgaWQ6IHN0cmluZywgcHJvcHM/OiBJbmZyYVN0YWNrUHJvcHMpIHtcbiAgICBzdXBlcihzY29wZSwgaWQsIHByb3BzKTtcblxuICAgIGNvbnN0IHN0YWdlID0gcHJvcHM/LnN0YWdlIHx8IFwiZGV2XCI7XG5cbiAgICAvLyBDcmVhdGUgTGFtYmRhIGZ1bmN0aW9uXG4gICAgY29uc3QgZ3JhcGhxbExhbWJkYSA9IG5ldyBsYW1iZGEuRnVuY3Rpb24odGhpcywgXCJHcmFwaFFMTGFtYmRhXCIsIHtcbiAgICAgIHJ1bnRpbWU6IGxhbWJkYS5SdW50aW1lLk5PREVKU18yMF9YLFxuICAgICAgaGFuZGxlcjogXCJsYW1iZGEuaGFuZGxlclwiLFxuICAgICAgY29kZTogbGFtYmRhLkNvZGUuZnJvbUFzc2V0KFxuICAgICAgICByZXNvbHZlKF9fZGlybmFtZSwgXCIuLlwiLCBcIi4uXCIsIFwiLi5cIiwgXCJhcHBzXCIsIFwiYXBpXCIsIFwiZGlzdFwiKSxcbiAgICAgICAge1xuICAgICAgICAgIGV4Y2x1ZGU6IFtcIioubWFwXCIsIFwiKi50ZXN0LmpzXCIsIFwiKi5zcGVjLmpzXCIsIFwiKi5kLnRzXCJdLFxuICAgICAgICB9LFxuICAgICAgKSxcbiAgICAgIG1lbW9yeVNpemU6IDEwMjQsXG4gICAgICB0aW1lb3V0OiBjZGsuRHVyYXRpb24uc2Vjb25kcygzMCksXG4gICAgICBlbnZpcm9ubWVudDoge1xuICAgICAgICAuLi5nZXREZWZhdWx0RW52aXJvbm1lbnRWYXJpYWJsZXModGhpcywgc3RhZ2UpLFxuICAgICAgfSxcbiAgICAgIGRlc2NyaXB0aW9uOiBgR3JhcGhRTCBBUEkgTGFtYmRhIGZ1bmN0aW9uIGZvciBTaW1wbGUgVGFzayBBcHAgKCR7c3RhZ2V9KWAsXG4gICAgfSk7XG5cbiAgICAvLyBHcmFudCBMYW1iZGEgcGVybWlzc2lvbnMgZm9yIFNlY3JldHMgTWFuYWdlciAoaWYgbmVlZGVkKVxuICAgIGdyYXBocWxMYW1iZGEuYWRkVG9Sb2xlUG9saWN5KFxuICAgICAgbmV3IGlhbS5Qb2xpY3lTdGF0ZW1lbnQoe1xuICAgICAgICBlZmZlY3Q6IGlhbS5FZmZlY3QuQUxMT1csXG4gICAgICAgIGFjdGlvbnM6IFtcInNlY3JldHNtYW5hZ2VyOkdldFNlY3JldFZhbHVlXCJdLFxuICAgICAgICByZXNvdXJjZXM6IFtcIipcIl0sXG4gICAgICB9KSxcbiAgICApO1xuXG4gICAgLy8gQ3JlYXRlIEFQSSBHYXRld2F5IHdpdGggTGFtYmRhUmVzdEFwaSAocHJveHkgaW50ZWdyYXRpb24pXG4gICAgY29uc3QgYXBpID0gbmV3IGFwaWdhdGV3YXkuTGFtYmRhUmVzdEFwaSh0aGlzLCBcIkdyYXBoUUxBcGlcIiwge1xuICAgICAgaGFuZGxlcjogZ3JhcGhxbExhbWJkYSxcbiAgICAgIHJlc3RBcGlOYW1lOiBgc2ltcGxlLXRhc2stZ3JhcGhxbC1hcGktJHtzdGFnZX1gLFxuICAgICAgZGVzY3JpcHRpb246IGBHcmFwaFFMIEFQSSBmb3IgU2ltcGxlIFRhc2sgQXBwICgke3N0YWdlfSlgLFxuICAgICAgZGVmYXVsdENvcnNQcmVmbGlnaHRPcHRpb25zOiB7XG4gICAgICAgIGFsbG93T3JpZ2luczogZ2V0Q29yc09yaWdpbnMoc3RhZ2UpLFxuICAgICAgICBhbGxvd01ldGhvZHM6IFtcIkdFVFwiLCBcIlBPU1RcIiwgXCJPUFRJT05TXCJdLFxuICAgICAgICBhbGxvd0hlYWRlcnM6IFtcbiAgICAgICAgICBcIkNvbnRlbnQtVHlwZVwiLFxuICAgICAgICAgIFwiWC1BbXotRGF0ZVwiLFxuICAgICAgICAgIFwiQXV0aG9yaXphdGlvblwiLFxuICAgICAgICAgIFwiWC1BcGktS2V5XCIsXG4gICAgICAgICAgXCJYLUFtei1TZWN1cml0eS1Ub2tlblwiLFxuICAgICAgICBdLFxuICAgICAgICBhbGxvd0NyZWRlbnRpYWxzOiB0cnVlLFxuICAgICAgICBtYXhBZ2U6IGNkay5EdXJhdGlvbi5kYXlzKDEpLFxuICAgICAgfSxcbiAgICAgIGRlcGxveU9wdGlvbnM6IHtcbiAgICAgICAgc3RhZ2VOYW1lOiBzdGFnZSxcbiAgICAgICAgdGhyb3R0bGluZ1JhdGVMaW1pdDogMTAwLFxuICAgICAgICB0aHJvdHRsaW5nQnVyc3RMaW1pdDogMjAwLFxuICAgICAgICBtZXRyaWNzRW5hYmxlZDogdHJ1ZSxcbiAgICAgICAgbG9nZ2luZ0xldmVsOiBhcGlnYXRld2F5Lk1ldGhvZExvZ2dpbmdMZXZlbC5JTkZPLFxuICAgICAgICBkYXRhVHJhY2VFbmFibGVkOiB0cnVlLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIC8vIE91dHB1dCB0aGUgQVBJIEdhdGV3YXkgVVJMXG4gICAgbmV3IGNkay5DZm5PdXRwdXQodGhpcywgXCJBcGlVcmxcIiwge1xuICAgICAgdmFsdWU6IGFwaS51cmwsXG4gICAgICBkZXNjcmlwdGlvbjogXCJHcmFwaFFMIEFQSSBHYXRld2F5IFVSTFwiLFxuICAgICAgZXhwb3J0TmFtZTogYFNpbXBsZVRhc2tBcGlVcmwtJHtzdGFnZX1gLFxuICAgIH0pO1xuXG4gICAgbmV3IGNkay5DZm5PdXRwdXQodGhpcywgXCJHcmFwaFFMRW5kcG9pbnRcIiwge1xuICAgICAgdmFsdWU6IGAke2FwaS51cmx9Z3JhcGhxbGAsXG4gICAgICBkZXNjcmlwdGlvbjogXCJHcmFwaFFMIGVuZHBvaW50IFVSTFwiLFxuICAgICAgZXhwb3J0TmFtZTogYFNpbXBsZVRhc2tHcmFwaFFMRW5kcG9pbnQtJHtzdGFnZX1gLFxuICAgIH0pO1xuXG4gICAgbmV3IGNkay5DZm5PdXRwdXQodGhpcywgXCJIZWFsdGhFbmRwb2ludFwiLCB7XG4gICAgICB2YWx1ZTogYCR7YXBpLnVybH1oZWFsdGhgLFxuICAgICAgZGVzY3JpcHRpb246IFwiSGVhbHRoIGNoZWNrIGVuZHBvaW50IFVSTFwiLFxuICAgICAgZXhwb3J0TmFtZTogYFNpbXBsZVRhc2tIZWFsdGhFbmRwb2ludC0ke3N0YWdlfWAsXG4gICAgfSk7XG5cbiAgICBuZXcgY2RrLkNmbk91dHB1dCh0aGlzLCBcIkxhbWJkYUZ1bmN0aW9uTmFtZVwiLCB7XG4gICAgICB2YWx1ZTogZ3JhcGhxbExhbWJkYS5mdW5jdGlvbk5hbWUsXG4gICAgICBkZXNjcmlwdGlvbjogXCJMYW1iZGEgZnVuY3Rpb24gbmFtZSBmb3IgbW9uaXRvcmluZ1wiLFxuICAgICAgZXhwb3J0TmFtZTogYFNpbXBsZVRhc2tMYW1iZGFGdW5jdGlvbk5hbWUtJHtzdGFnZX1gLFxuICAgIH0pO1xuXG4gICAgbmV3IGNkay5DZm5PdXRwdXQodGhpcywgXCJBcGlHYXRld2F5UmVzdEFwaUlkXCIsIHtcbiAgICAgIHZhbHVlOiBhcGkucmVzdEFwaUlkLFxuICAgICAgZGVzY3JpcHRpb246IFwiQVBJIEdhdGV3YXkgUkVTVCBBUEkgSUQgZm9yIG1vbml0b3JpbmdcIixcbiAgICAgIGV4cG9ydE5hbWU6IGBTaW1wbGVUYXNrQXBpR2F0ZXdheVJlc3RBcGlJZC0ke3N0YWdlfWAsXG4gICAgfSk7XG5cbiAgICB0aGlzLmxhbWJkYUZ1bmN0aW9uTmFtZSA9IGdyYXBocWxMYW1iZGEuZnVuY3Rpb25OYW1lO1xuICAgIHRoaXMuYXBpR2F0ZXdheVJlc3RBcGlJZCA9IGFwaS5yZXN0QXBpSWQ7XG4gIH1cblxuICBwdWJsaWMgcmVhZG9ubHkgbGFtYmRhRnVuY3Rpb25OYW1lOiBzdHJpbmc7XG4gIHB1YmxpYyByZWFkb25seSBhcGlHYXRld2F5UmVzdEFwaUlkOiBzdHJpbmc7XG59XG5cbiJdfQ==
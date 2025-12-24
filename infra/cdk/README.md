# Simple Task App Infrastructure (CDK)

AWS CDK stack for deploying the Simple Task App GraphQL API with API Gateway and Lambda.

## Architecture

- **Lambda Function**: Runs the GraphQL Yoga server
- **API Gateway REST API**: Exposes the Lambda function via HTTP endpoints
- **CORS Configuration**: Enables CORS for frontend applications

## Prerequisites

1. **AWS CLI Setup**

```bash
aws configure
aws sts get-caller-identity
```

2. **Bootstrap CDK (First Time Only)**

```bash
cd infra/cdk
pnpm install
cdk bootstrap aws://055681497159/us-east-1
```

## Deployment

### Deploy to Dev

```bash
# From project root
pnpm cdk:dev:deploy
```

### Deploy to Staging

```bash
pnpm cdk:staging:deploy
```

### Deploy to Production

```bash
pnpm cdk:prod:deploy
```

## Stack Outputs

After deployment, the stack outputs:

- `ApiUrl` - API Gateway base URL
- `GraphQLEndpoint` - GraphQL endpoint URL
- `HealthEndpoint` - Health check endpoint URL
- `LambdaFunctionName` - Lambda function name
- `ApiGatewayRestApiId` - API Gateway REST API ID

## Environment Variables

Environment variables are loaded from `.env.{stage}` files in the project root. The CDK stack reads these files and passes them to the Lambda function.

## Cost Considerations

- API Gateway: Pay per request
- Lambda: Pay per invocation and compute time
- CloudWatch Logs: Pay for log storage

For development, costs should be minimal. Monitor usage in AWS Console.


# Simple Task App

A todo list application built with CDK, Turbo REPO, and AWS Lambda.

## Architecture

- **Monorepo**: Turbo REPO with pnpm workspaces
- **Backend**: GraphQL API with GraphQL Yoga
- **Database**: PostgreSQL with Prisma ORM
- **Infrastructure**: AWS CDK with API Gateway and Lambda
- **Authentication**: JWT-based authentication

## Project Structure

```
simple-task-app/
├── apps/
│   └── api/              # GraphQL API (Lambda function)
├── packages/
│   └── database/         # Prisma schema and client
├── infra/
│   └── cdk/              # AWS CDK infrastructure
└── .env.{stage}          # Environment files
```

## Prerequisites

- **Node.js**: >= 20.0.0
- **pnpm**: >= 10.25.0
- **PostgreSQL**: Running locally or remotely
- **AWS CLI**: Configured with credentials
- **AWS CDK**: Installed globally (`npm install -g aws-cdk`)

## Setup

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Database Setup

Create a PostgreSQL database:

```bash
# Using psql
createdb task_tool

# Or using SQL
psql -U postgres
CREATE DATABASE task_tool;
```

### 3. Environment Configuration

Copy the example environment file and update with your values:

```bash
cp env.example .env.dev
```

Update `.env.dev` with your database credentials:

```env
DATABASE_URL=postgresql://postgres:1234@localhost:5432/task_tool
DIRECT_URL=postgresql://postgres:1234@localhost:5432/task_tool
JWT_SECRET=USPER_SECRET_DOG
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

Create similar files for staging and production:
- `.env.staging`
- `.env.prod`

### 4. Generate Prisma Client

```bash
pnpm db:generate
```

### 5. Run Database Migrations

```bash
# Create initial migration
pnpm db:migrate:create --name init

# Apply migrations
pnpm db:migrate:deploy
```

## Development

### Run API Locally

```bash
pnpm --filter @simple-task-app/api dev
```

The API will be available at `http://localhost:4000/graphql` with GraphiQL interface.

### Build Lambda Function

```bash
pnpm build:lambda
```

This creates the bundled Lambda function in `apps/api/dist/`.

## AWS Deployment

### 1. Bootstrap CDK (First Time Only)

```bash
cd infra/cdk
pnpm install
cdk bootstrap aws://055681497159/us-east-1
```

### 2. Deploy to Dev

```bash
# From project root
pnpm cdk:dev:deploy
```

### 3. Deploy to Staging

```bash
pnpm cdk:staging:deploy
```

### 4. Deploy to Production

```bash
pnpm cdk:prod:deploy
```

### 5. View Stack Outputs

After deployment, CDK will output:
- API Gateway URL
- GraphQL endpoint URL
- Health check endpoint URL

## GraphQL API

### Authentication

All task-related queries and mutations require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### Mutations

#### Register User

```graphql
mutation Register {
  register(input: {
    email: "user@example.com"
    password: "password123"
    name: "John Doe"
  }) {
    user {
      id
      email
      name
    }
    token
  }
}
```

#### Login

```graphql
mutation Login {
  login(input: {
    email: "user@example.com"
    password: "password123"
  }) {
    user {
      id
      email
    }
    token
  }
}
```

#### Create Task

```graphql
mutation CreateTask {
  createTask(input: {
    title: "Complete project"
    description: "Finish the todo app"
    priority: "high"
  }) {
    id
    title
    completed
  }
}
```

#### Update Task

```graphql
mutation UpdateTask {
  updateTask(
    id: "task-id"
    input: {
      completed: true
      title: "Updated title"
    }
  ) {
    id
    title
    completed
  }
}
```

#### Delete Task

```graphql
mutation DeleteTask {
  deleteTask(id: "task-id")
}
```

### Queries

#### Get All Tasks

```graphql
query GetTasks {
  tasks {
    id
    title
    description
    completed
    priority
    due_date
  }
}
```

#### Get Tasks by Status

```graphql
query GetCompletedTasks {
  tasks(completed: true) {
    id
    title
    completed
  }
}
```

#### Get Single Task

```graphql
query GetTask {
  task(id: "task-id") {
    id
    title
    description
    completed
    priority
  }
}
```

## Database Schema

### User

- `id`: UUID (primary key)
- `email`: String (unique)
- `password`: String (hashed)
- `name`: String (optional)
- `created_at`: DateTime
- `updated_at`: DateTime

### Task

- `id`: UUID (primary key)
- `title`: String
- `description`: String (optional)
- `completed`: Boolean (default: false)
- `due_date`: DateTime (optional)
- `priority`: String (default: "medium") - values: "low", "medium", "high"
- `user_id`: UUID (foreign key to User)
- `created_at`: DateTime
- `updated_at`: DateTime

## Scripts

### Development

- `pnpm dev` - Run all apps in development mode
- `pnpm build` - Build all packages
- `pnpm build:lambda` - Build Lambda function for deployment
- `pnpm type-check` - Type check all packages
- `pnpm lint` - Lint all packages

### Database

- `pnpm db:generate` - Generate Prisma Client
- `pnpm db:migrate:create` - Create new migration file
- `pnpm db:migrate:deploy` - Apply migrations to database

### CDK Deployment

- `pnpm cdk:dev:synth` - Synthesize CDK stack for dev
- `pnpm cdk:dev:deploy` - Deploy to dev environment
- `pnpm cdk:staging:deploy` - Deploy to staging
- `pnpm cdk:prod:deploy` - Deploy to production

## Environment Variables

Required environment variables (set in `.env.{stage}` files):

- `DATABASE_URL` - PostgreSQL connection string
- `DIRECT_URL` - Direct PostgreSQL connection (for migrations)
- `JWT_SECRET` - Secret key for JWT token signing
- `CORS_ORIGINS` - Comma-separated list of allowed CORS origins
- `STAGE` - Deployment stage (dev, staging, prod)
- `NODE_ENV` - Node environment (development, production)

## Troubleshooting

### Lambda Deployment Issues

1. Ensure Lambda function is built: `pnpm build:lambda`
2. Check that Prisma binaries are copied to `dist/node_modules/`
3. Verify environment variables are set in `.env.{stage}` file

### Database Connection Issues

1. Verify `DATABASE_URL` is correct in `.env.{stage}` file
2. Ensure database is accessible from your network
3. Check PostgreSQL is running: `pg_isready`

### CORS Issues

1. Update `CORS_ORIGINS` in `.env.{stage}` file
2. Redeploy CDK stack after changing CORS origins

## License

MIT

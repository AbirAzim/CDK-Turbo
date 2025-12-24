#!/usr/bin/env node
import * as cdk from "aws-cdk-lib";
import "source-map-support/register";
import { InfraStack } from "../lib/infra-stack";

const app = new cdk.App();

const getEnv = (stageName: string): cdk.Environment => {
  if (stageName === "prod") {
    return {
      account: process.env.CDK_DEFAULT_ACCOUNT || "055681497159",
      region: process.env.CDK_DEFAULT_REGION || "us-east-1",
    };
  }
  return {
    account: process.env.CDK_DEFAULT_ACCOUNT || "055681497159",
    region: process.env.CDK_DEFAULT_REGION || "us-east-1",
  };
};

const createStacksForStage = (stage: string) => {
  const env = getEnv(stage);

  const apiStack = new InfraStack(app, `SimpleTaskApiStack-${stage}`, {
    stage,
    env,
    description: `Simple Task App GraphQL API infrastructure (${stage})`,
    stackName: `simple-task-api-${stage}`,
  });
};

const stage = app.node.tryGetContext("stage") as string | undefined;

if (stage) {
  createStacksForStage(stage);
} else {
  createStacksForStage("dev");
  createStacksForStage("staging");
  createStacksForStage("prod");
}


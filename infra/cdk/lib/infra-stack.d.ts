import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
export interface InfraStackProps extends cdk.StackProps {
    stage?: string;
}
export declare class InfraStack extends cdk.Stack {
    constructor(scope: Construct, id: string, props?: InfraStackProps);
    readonly lambdaFunctionName: string;
    readonly apiGatewayRestApiId: string;
}

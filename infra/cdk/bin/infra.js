#!/usr/bin/env node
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
const cdk = __importStar(require("aws-cdk-lib"));
require("source-map-support/register");
const infra_stack_1 = require("../lib/infra-stack");
const app = new cdk.App();
const getEnv = (stageName) => {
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
const createStacksForStage = (stage) => {
    const env = getEnv(stage);
    const apiStack = new infra_stack_1.InfraStack(app, `SimpleTaskApiStack-${stage}`, {
        stage,
        env,
        description: `Simple Task App GraphQL API infrastructure (${stage})`,
        stackName: `simple-task-api-${stage}`,
    });
};
const stage = app.node.tryGetContext("stage");
if (stage) {
    createStacksForStage(stage);
}
else {
    createStacksForStage("dev");
    createStacksForStage("staging");
    createStacksForStage("prod");
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5mcmEuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJpbmZyYS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFDQSxpREFBbUM7QUFDbkMsdUNBQXFDO0FBQ3JDLG9EQUFnRDtBQUVoRCxNQUFNLEdBQUcsR0FBRyxJQUFJLEdBQUcsQ0FBQyxHQUFHLEVBQUUsQ0FBQztBQUUxQixNQUFNLE1BQU0sR0FBRyxDQUFDLFNBQWlCLEVBQW1CLEVBQUU7SUFDcEQsSUFBSSxTQUFTLEtBQUssTUFBTSxFQUFFLENBQUM7UUFDekIsT0FBTztZQUNMLE9BQU8sRUFBRSxPQUFPLENBQUMsR0FBRyxDQUFDLG1CQUFtQixJQUFJLGNBQWM7WUFDMUQsTUFBTSxFQUFFLE9BQU8sQ0FBQyxHQUFHLENBQUMsa0JBQWtCLElBQUksV0FBVztTQUN0RCxDQUFDO0lBQ0osQ0FBQztJQUNELE9BQU87UUFDTCxPQUFPLEVBQUUsT0FBTyxDQUFDLEdBQUcsQ0FBQyxtQkFBbUIsSUFBSSxjQUFjO1FBQzFELE1BQU0sRUFBRSxPQUFPLENBQUMsR0FBRyxDQUFDLGtCQUFrQixJQUFJLFdBQVc7S0FDdEQsQ0FBQztBQUNKLENBQUMsQ0FBQztBQUVGLE1BQU0sb0JBQW9CLEdBQUcsQ0FBQyxLQUFhLEVBQUUsRUFBRTtJQUM3QyxNQUFNLEdBQUcsR0FBRyxNQUFNLENBQUMsS0FBSyxDQUFDLENBQUM7SUFFMUIsTUFBTSxRQUFRLEdBQUcsSUFBSSx3QkFBVSxDQUFDLEdBQUcsRUFBRSxzQkFBc0IsS0FBSyxFQUFFLEVBQUU7UUFDbEUsS0FBSztRQUNMLEdBQUc7UUFDSCxXQUFXLEVBQUUsK0NBQStDLEtBQUssR0FBRztRQUNwRSxTQUFTLEVBQUUsbUJBQW1CLEtBQUssRUFBRTtLQUN0QyxDQUFDLENBQUM7QUFDTCxDQUFDLENBQUM7QUFFRixNQUFNLEtBQUssR0FBRyxHQUFHLENBQUMsSUFBSSxDQUFDLGFBQWEsQ0FBQyxPQUFPLENBQXVCLENBQUM7QUFFcEUsSUFBSSxLQUFLLEVBQUUsQ0FBQztJQUNWLG9CQUFvQixDQUFDLEtBQUssQ0FBQyxDQUFDO0FBQzlCLENBQUM7S0FBTSxDQUFDO0lBQ04sb0JBQW9CLENBQUMsS0FBSyxDQUFDLENBQUM7SUFDNUIsb0JBQW9CLENBQUMsU0FBUyxDQUFDLENBQUM7SUFDaEMsb0JBQW9CLENBQUMsTUFBTSxDQUFDLENBQUM7QUFDL0IsQ0FBQyIsInNvdXJjZXNDb250ZW50IjpbIiMhL3Vzci9iaW4vZW52IG5vZGVcbmltcG9ydCAqIGFzIGNkayBmcm9tIFwiYXdzLWNkay1saWJcIjtcbmltcG9ydCBcInNvdXJjZS1tYXAtc3VwcG9ydC9yZWdpc3RlclwiO1xuaW1wb3J0IHsgSW5mcmFTdGFjayB9IGZyb20gXCIuLi9saWIvaW5mcmEtc3RhY2tcIjtcblxuY29uc3QgYXBwID0gbmV3IGNkay5BcHAoKTtcblxuY29uc3QgZ2V0RW52ID0gKHN0YWdlTmFtZTogc3RyaW5nKTogY2RrLkVudmlyb25tZW50ID0+IHtcbiAgaWYgKHN0YWdlTmFtZSA9PT0gXCJwcm9kXCIpIHtcbiAgICByZXR1cm4ge1xuICAgICAgYWNjb3VudDogcHJvY2Vzcy5lbnYuQ0RLX0RFRkFVTFRfQUNDT1VOVCB8fCBcIjA1NTY4MTQ5NzE1OVwiLFxuICAgICAgcmVnaW9uOiBwcm9jZXNzLmVudi5DREtfREVGQVVMVF9SRUdJT04gfHwgXCJ1cy1lYXN0LTFcIixcbiAgICB9O1xuICB9XG4gIHJldHVybiB7XG4gICAgYWNjb3VudDogcHJvY2Vzcy5lbnYuQ0RLX0RFRkFVTFRfQUNDT1VOVCB8fCBcIjA1NTY4MTQ5NzE1OVwiLFxuICAgIHJlZ2lvbjogcHJvY2Vzcy5lbnYuQ0RLX0RFRkFVTFRfUkVHSU9OIHx8IFwidXMtZWFzdC0xXCIsXG4gIH07XG59O1xuXG5jb25zdCBjcmVhdGVTdGFja3NGb3JTdGFnZSA9IChzdGFnZTogc3RyaW5nKSA9PiB7XG4gIGNvbnN0IGVudiA9IGdldEVudihzdGFnZSk7XG5cbiAgY29uc3QgYXBpU3RhY2sgPSBuZXcgSW5mcmFTdGFjayhhcHAsIGBTaW1wbGVUYXNrQXBpU3RhY2stJHtzdGFnZX1gLCB7XG4gICAgc3RhZ2UsXG4gICAgZW52LFxuICAgIGRlc2NyaXB0aW9uOiBgU2ltcGxlIFRhc2sgQXBwIEdyYXBoUUwgQVBJIGluZnJhc3RydWN0dXJlICgke3N0YWdlfSlgLFxuICAgIHN0YWNrTmFtZTogYHNpbXBsZS10YXNrLWFwaS0ke3N0YWdlfWAsXG4gIH0pO1xufTtcblxuY29uc3Qgc3RhZ2UgPSBhcHAubm9kZS50cnlHZXRDb250ZXh0KFwic3RhZ2VcIikgYXMgc3RyaW5nIHwgdW5kZWZpbmVkO1xuXG5pZiAoc3RhZ2UpIHtcbiAgY3JlYXRlU3RhY2tzRm9yU3RhZ2Uoc3RhZ2UpO1xufSBlbHNlIHtcbiAgY3JlYXRlU3RhY2tzRm9yU3RhZ2UoXCJkZXZcIik7XG4gIGNyZWF0ZVN0YWNrc0ZvclN0YWdlKFwic3RhZ2luZ1wiKTtcbiAgY3JlYXRlU3RhY2tzRm9yU3RhZ2UoXCJwcm9kXCIpO1xufVxuXG4iXX0=
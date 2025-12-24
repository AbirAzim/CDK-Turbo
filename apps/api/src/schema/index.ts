import { buildSchema } from "type-graphql";
import { UserResolver } from "../resolvers/UserResolver";
import { TaskResolver } from "../resolvers/TaskResolver";
import { authChecker } from "../utils/authMiddleware";

export async function createSchema() {
  return buildSchema({
    resolvers: [UserResolver, TaskResolver],
    validate: false,
    authChecker,
  });
}


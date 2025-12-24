import { AuthChecker } from "type-graphql";
import { AppContext } from "../types";

export const authChecker: AuthChecker<AppContext> = ({ context }) => {
  return !!context.userId;
};


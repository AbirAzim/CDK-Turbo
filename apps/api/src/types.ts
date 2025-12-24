import { User, Task } from "@simple-task-app/database";

export interface AppContext {
  userId?: string;
  user?: User;
}

export interface AuthPayload {
  userId: string;
  email: string;
}


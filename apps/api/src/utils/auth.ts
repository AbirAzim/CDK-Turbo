import { AuthService } from "../services/authService";
import { AppContext } from "../types";
import { prisma } from "@simple-task-app/database";

export async function getContextFromToken(token?: string): Promise<AppContext> {
  if (!token) {
    return {};
  }

  const authService = new AuthService();
  const payload = authService.verifyToken(token);

  if (!payload) {
    return {};
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
  });

  return {
    userId: payload.userId,
    user: user || undefined,
  };
}


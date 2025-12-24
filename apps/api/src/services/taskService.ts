import { prisma, Task, User } from "@simple-task-app/database";

export class TaskService {
  async createTask(
    userId: string,
    title: string,
    description?: string,
    dueDate?: Date,
    priority?: string
  ): Promise<Task> {
    return prisma.task.create({
      data: {
        title,
        description: description || null,
        due_date: dueDate || null,
        priority: priority || "medium",
        user_id: userId,
      },
    });
  }

  async getTasks(userId: string, completed?: boolean): Promise<Task[]> {
    const where: any = { user_id: userId };
    if (completed !== undefined) {
      where.completed = completed;
    }

    return prisma.task.findMany({
      where,
      orderBy: { created_at: "desc" },
    });
  }

  async getTaskById(taskId: string, userId: string): Promise<Task | null> {
    return prisma.task.findFirst({
      where: {
        id: taskId,
        user_id: userId,
      },
    });
  }

  async updateTask(
    taskId: string,
    userId: string,
    data: {
      title?: string;
      description?: string;
      completed?: boolean;
      dueDate?: Date;
      priority?: string;
    }
  ): Promise<Task> {
    const task = await this.getTaskById(taskId, userId);
    if (!task) {
      throw new Error("Task not found");
    }

    return prisma.task.update({
      where: { id: taskId },
      data: {
        title: data.title,
        description: data.description,
        completed: data.completed,
        due_date: data.dueDate,
        priority: data.priority,
      },
    });
  }

  async deleteTask(taskId: string, userId: string): Promise<void> {
    const task = await this.getTaskById(taskId, userId);
    if (!task) {
      throw new Error("Task not found");
    }

    await prisma.task.delete({
      where: { id: taskId },
    });
  }
}


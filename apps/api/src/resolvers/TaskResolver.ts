import {
  ObjectType,
  Field,
  InputType,
  Query,
  Mutation,
  Arg,
  Resolver,
  Ctx,
  Authorized,
} from "type-graphql";
import { Task } from "@simple-task-app/database";
import { TaskService } from "../services/taskService";
import { AppContext } from "../types";

@ObjectType()
export class TaskType {
  @Field()
  id!: string;

  @Field()
  title!: string;

  @Field({ nullable: true })
  description?: string;

  @Field()
  completed!: boolean;

  @Field({ nullable: true })
  due_date?: Date;

  @Field()
  priority!: string;

  @Field()
  user_id!: string;

  @Field()
  created_at!: Date;

  @Field()
  updated_at!: Date;
}

@InputType()
export class CreateTaskInput {
  @Field()
  title!: string;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  dueDate?: Date;

  @Field({ nullable: true })
  priority?: string;
}

@InputType()
export class UpdateTaskInput {
  @Field({ nullable: true })
  title?: string;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  completed?: boolean;

  @Field({ nullable: true })
  dueDate?: Date;

  @Field({ nullable: true })
  priority?: string;
}

@Resolver()
export class TaskResolver {
  private taskService = new TaskService();

  @Authorized()
  @Query(() => [TaskType])
  async tasks(
    @Ctx() ctx: AppContext,
    @Arg("completed", { nullable: true }) completed?: boolean
  ): Promise<TaskType[]> {
    if (!ctx.userId) {
      throw new Error("Unauthorized");
    }

    const tasks = await this.taskService.getTasks(ctx.userId, completed);
    return tasks.map((task) => ({
      id: task.id,
      title: task.title,
      description: task.description || undefined,
      completed: task.completed,
      due_date: task.due_date || undefined,
      priority: task.priority,
      user_id: task.user_id,
      created_at: task.created_at,
      updated_at: task.updated_at,
    }));
  }

  @Authorized()
  @Query(() => TaskType, { nullable: true })
  async task(@Ctx() ctx: AppContext, @Arg("id") id: string): Promise<TaskType | null> {
    if (!ctx.userId) {
      throw new Error("Unauthorized");
    }

    const task = await this.taskService.getTaskById(id, ctx.userId);
    if (!task) {
      return null;
    }

    return {
      id: task.id,
      title: task.title,
      description: task.description || undefined,
      completed: task.completed,
      due_date: task.due_date || undefined,
      priority: task.priority,
      user_id: task.user_id,
      created_at: task.created_at,
      updated_at: task.updated_at,
    };
  }

  @Authorized()
  @Mutation(() => TaskType)
  async createTask(
    @Ctx() ctx: AppContext,
    @Arg("input") input: CreateTaskInput
  ): Promise<TaskType> {
    if (!ctx.userId) {
      throw new Error("Unauthorized");
    }

    const task = await this.taskService.createTask(
      ctx.userId,
      input.title,
      input.description,
      input.dueDate,
      input.priority
    );

    return {
      id: task.id,
      title: task.title,
      description: task.description || undefined,
      completed: task.completed,
      due_date: task.due_date || undefined,
      priority: task.priority,
      user_id: task.user_id,
      created_at: task.created_at,
      updated_at: task.updated_at,
    };
  }

  @Authorized()
  @Mutation(() => TaskType)
  async updateTask(
    @Ctx() ctx: AppContext,
    @Arg("id") id: string,
    @Arg("input") input: UpdateTaskInput
  ): Promise<TaskType> {
    if (!ctx.userId) {
      throw new Error("Unauthorized");
    }

    const task = await this.taskService.updateTask(id, ctx.userId, {
      title: input.title,
      description: input.description,
      completed: input.completed,
      dueDate: input.dueDate,
      priority: input.priority,
    });

    return {
      id: task.id,
      title: task.title,
      description: task.description || undefined,
      completed: task.completed,
      due_date: task.due_date || undefined,
      priority: task.priority,
      user_id: task.user_id,
      created_at: task.created_at,
      updated_at: task.updated_at,
    };
  }

  @Authorized()
  @Mutation(() => Boolean)
  async deleteTask(@Ctx() ctx: AppContext, @Arg("id") id: string): Promise<boolean> {
    if (!ctx.userId) {
      throw new Error("Unauthorized");
    }

    await this.taskService.deleteTask(id, ctx.userId);
    return true;
  }
}


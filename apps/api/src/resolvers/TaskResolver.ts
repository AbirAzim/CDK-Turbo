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
} from 'type-graphql';
import { TaskService } from '../services/taskService';
import { AppContext } from '../types';

@ObjectType()
export class TaskType {
	@Field(() => String)
	id!: string;

	@Field(() => String)
	title!: string;

	@Field(() => String, { nullable: true })
	description?: string;

	@Field(() => Boolean)
	completed!: boolean;

	@Field(() => Date, { nullable: true })
	due_date?: Date;

	@Field(() => String)
	priority!: string;

	@Field(() => String)
	user_id!: string;

	@Field(() => Date)
	created_at!: Date;

	@Field(() => Date)
	updated_at!: Date;
}

@InputType()
export class CreateTaskInput {
	@Field(() => String)
	title!: string;

	@Field(() => String, { nullable: true })
	description?: string;

	@Field(() => Date, { nullable: true })
	dueDate?: Date;

	@Field(() => String, { nullable: true })
	priority?: string;
}

@InputType()
export class UpdateTaskInput {
	@Field(() => String, { nullable: true })
	title?: string;

	@Field(() => String, { nullable: true })
	description?: string;

	@Field(() => Boolean, { nullable: true })
	completed?: boolean;

	@Field(() => Date, { nullable: true })
	dueDate?: Date;

	@Field(() => String, { nullable: true })
	priority?: string;
}

@Resolver()
export class TaskResolver {
	private taskService = new TaskService();

	@Authorized()
	@Query(() => [TaskType])
	async tasks(
		@Ctx() ctx: AppContext,
		@Arg('completed', () => Boolean, { nullable: true }) completed?: boolean
	): Promise<TaskType[]> {
		if (!ctx.userId) {
			throw new Error('Unauthorized');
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
	async task(
		@Ctx() ctx: AppContext,
		@Arg('id', () => String) id: string
	): Promise<TaskType | null> {
		if (!ctx.userId) {
			throw new Error('Unauthorized');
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
		@Arg('input', () => CreateTaskInput) input: CreateTaskInput
	): Promise<TaskType> {
		if (!ctx.userId) {
			throw new Error('Unauthorized');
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
		@Arg('id', () => String) id: string,
		@Arg('input', () => UpdateTaskInput) input: UpdateTaskInput
	): Promise<TaskType> {
		if (!ctx.userId) {
			throw new Error('Unauthorized');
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
	async deleteTask(
		@Ctx() ctx: AppContext,
		@Arg('id', () => String) id: string
	): Promise<boolean> {
		if (!ctx.userId) {
			throw new Error('Unauthorized');
		}

		await this.taskService.deleteTask(id, ctx.userId);
		return true;
	}
}

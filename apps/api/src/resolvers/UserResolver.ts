import {
	ObjectType,
	Field,
	InputType,
	Mutation,
	Arg,
	Resolver,
} from 'type-graphql';
import { AuthService } from '../services/authService';

@ObjectType()
export class UserType {
	@Field(() => String)
	id!: string;

	@Field(() => String)
	email!: string;

	@Field(() => String, { nullable: true })
	name?: string;

	@Field(() => Date)
	created_at!: Date;

	@Field(() => Date)
	updated_at!: Date;
}

@InputType()
export class RegisterInput {
	@Field(() => String)
	email!: string;

	@Field(() => String)
	password!: string;

	@Field(() => String, { nullable: true })
	name?: string;
}

@InputType()
export class LoginInput {
	@Field(() => String)
	email!: string;

	@Field(() => String)
	password!: string;
}

@ObjectType()
export class AuthResponse {
	@Field(() => UserType)
	user!: UserType;

	@Field(() => String)
	token!: string;
}

@Resolver()
export class UserResolver {
	private authService = new AuthService();

	@Mutation(() => AuthResponse)
	async register(
		@Arg('input', () => RegisterInput) input: RegisterInput
	): Promise<AuthResponse> {
		const user = await this.authService.register(
			input.email,
			input.password,
			input.name
		);
		const token = this.authService.generateToken({
			userId: user.id,
			email: user.email,
		});

		return {
			user: {
				id: user.id,
				email: user.email,
				name: user.name || undefined,
				created_at: user.created_at,
				updated_at: user.updated_at,
			},
			token,
		};
	}

	@Mutation(() => AuthResponse)
	async login(
		@Arg('input', () => LoginInput) input: LoginInput
	): Promise<AuthResponse> {
		const { user, token } = await this.authService.login(
			input.email,
			input.password
		);

		return {
			user: {
				id: user.id,
				email: user.email,
				name: user.name || undefined,
				created_at: user.created_at,
				updated_at: user.updated_at,
			},
			token,
		};
	}
}

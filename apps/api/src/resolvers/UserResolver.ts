import { ObjectType, Field, InputType, Mutation, Arg, Resolver } from "type-graphql";
import { User } from "@simple-task-app/database";
import { AuthService } from "../services/authService";

@ObjectType()
export class UserType {
  @Field()
  id!: string;

  @Field()
  email!: string;

  @Field({ nullable: true })
  name?: string;

  @Field()
  created_at!: Date;

  @Field()
  updated_at!: Date;
}

@InputType()
export class RegisterInput {
  @Field()
  email!: string;

  @Field()
  password!: string;

  @Field({ nullable: true })
  name?: string;
}

@InputType()
export class LoginInput {
  @Field()
  email!: string;

  @Field()
  password!: string;
}

@ObjectType()
export class AuthResponse {
  @Field(() => UserType)
  user!: UserType;

  @Field()
  token!: string;
}

@Resolver()
export class UserResolver {
  private authService = new AuthService();

  @Mutation(() => AuthResponse)
  async register(@Arg("input") input: RegisterInput): Promise<AuthResponse> {
    const user = await this.authService.register(input.email, input.password, input.name);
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
  async login(@Arg("input") input: LoginInput): Promise<AuthResponse> {
    const { user, token } = await this.authService.login(input.email, input.password);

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


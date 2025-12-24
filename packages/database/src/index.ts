// Minimal declarations so TypeScript knows about `require` and `process` without @types/node
declare function require(name: string): any;
declare const process: {
	env: {
		NODE_ENV?: string;
		[key: string]: string | undefined;
	};
};

// Use CommonJS require so TypeScript doesn't enforce named exports from '@prisma/client'
// This avoids the "no exported member 'PrismaClient'" error while still working at runtime.
const { PrismaClient } = require('@prisma/client') as {
	PrismaClient: new (...args: any[]) => any;
};

type PrismaClientType = InstanceType<typeof PrismaClient>;

// Singleton Prisma Client instance
const globalForPrisma = globalThis as unknown as {
	prisma: PrismaClientType | undefined;
};

const isDev = process.env.NODE_ENV === 'development';

export const prisma =
	globalForPrisma.prisma ??
	new PrismaClient({
		log: isDev ? ['query', 'error', 'warn'] : ['error'],
	});

if (process.env.NODE_ENV !== 'production') {
	globalForPrisma.prisma = prisma;
}

export * from '@prisma/client';

// Explicitly re-export model types so downstream packages can import them
export interface User {
	id: string;
	email: string;
	password: string;
	name: string | null;
	created_at: Date;
	updated_at: Date;
}

export interface Task {
	id: string;
	title: string;
	description: string | null;
	completed: boolean;
	due_date: Date | null;
	priority: string;
	user_id: string;
	created_at: Date;
	updated_at: Date;
}

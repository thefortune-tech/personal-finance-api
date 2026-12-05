import { AppError } from "../../../../../shared/errors/app-error.js";

import type { UserRepository } from "../user.repository.js";

import type { PasswordHasher } from "../password-hasher.js";

import type { TokenGenerator } from "../token-generator.js";


export type LoginUserInput = {
    email: string;
    password: string;
};

export type LoginResult = {
    user: {
        id: string;
        name: string;
        email: string;
        createdAt: Date;
    };
    accessToken: string;
};

export class LoginUserUseCase {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly passwordHasher: PasswordHasher,
        private readonly tokenGenerator: TokenGenerator,
    ) {}

    async execute(input: LoginUserInput): Promise<LoginResult> {
        const user = await this.userRepository.findByEmail(input.email);

        if (!user) {
            throw new AppError("Invalid email or password", 401);
        }

        const isPasswordValid = await this.passwordHasher.compare(
            input.password,
            user.passwordHash,
        );

        if (!isPasswordValid) {
            throw new AppError("Invalid email or password", 401);
        }

        const accessToken = this.tokenGenerator.generate(user.id);

        return {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                createdAt: user.createdAt,
            },
            accessToken,
        };
    }
}
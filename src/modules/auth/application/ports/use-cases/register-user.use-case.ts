import { AppError } from "../../../../../shared/errors/app-error.js";

import type { UserRepository } from "../user.repository.js";

import type { PasswordHasher } from "../password-hasher.js";

export type RegisterUserInput={
    name:string;
    email:string;
    password:string;
};

export type RegisteredUser={
    id: string;
    name: string;
    email: string;
    createdAt:Date;
};

export class RegisterUserUseCase{
    constructor(
        private readonly userRepository:UserRepository,
        private readonly passwordHasher:PasswordHasher,
    ){}

    async execute(input:RegisterUserInput):Promise<RegisteredUser>{
        const existingUser=await this.userRepository.findByEmail(
            input.email,
        );
        if(existingUser){
            throw new AppError("An account with this email already exists",409);

        }
        const passwordHash =await this.passwordHasher.hash(input.password);

        const user = await this.userRepository.create({
            name:input.name,
            email:input.email,
            passwordHash,
        });

        return {
            id:user.id,
            name:user.name,
            email:user.email,
            createdAt:user.createdAt
        }
    }
}
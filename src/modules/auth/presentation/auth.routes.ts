
import { Router } from "express";

import { validateRequest } from "../../../shared/middleware/validate-request.js";
import { registerSchema } from "./validators/register.validator.js";

import { AuthController } from "./controllers/auth.controller.js";
import { RegisterUserUseCase } from "../application/ports/use-cases/register-user.use-case.js";
import { PrismaUserRepository } from "../infrastructure/repositories/prisma-user.repository.js";
import { BcryptPasswordHasher } from "../infrastructure/security/bcrypt-password-hasher.js";
import { loginSchema } from "./validators/login.validator.js";
import { JwtTokenGenerator } from "../infrastructure/security/jwt-token-generator.js";
import { LoginUserUseCase } from "../application/ports/use-cases/login-user.use-case.js";
const authRouter = Router();

// Infrastructure dependencies
const userRepository = new PrismaUserRepository();
const passwordHasher = new BcryptPasswordHasher();
const tokenGenerator=new JwtTokenGenerator();
// Application use case
const registerUserUseCase = new RegisterUserUseCase(
    userRepository,
    passwordHasher,
);
const loginUserUseCase= new LoginUserUseCase(
    userRepository,
    passwordHasher,
    tokenGenerator,
);
// Presentation controller
const authController = new AuthController(registerUserUseCase, loginUserUseCase);

// Registration endpoint
authRouter.post(
    "/register",
    validateRequest(registerSchema),
    authController.register,
);

authRouter.post(
    "/login",
    validateRequest(loginSchema),
    authController.login
)

export default authRouter;

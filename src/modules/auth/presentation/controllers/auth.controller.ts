
import type { RequestHandler } from "express";

import type { RegisterUserUseCase } from "../../application/ports/use-cases/register-user.use-case.js";
import type { LoginUserUseCase } from "../../application/ports/use-cases/login-user.use-case.js";
export class AuthController {
    constructor(
        private readonly registerUserUseCase: RegisterUserUseCase,
        private readonly loginUserUseCase:LoginUserUseCase
    ) {}

    register: RequestHandler = async (req, res, next) => {
        try {
            const user = await this.registerUserUseCase.execute(req.body);

            res.status(201).json({
                success: true,
                message: "Account created successfully",
                data: {
                    user,
                },
            });
        } catch (error) {
            next(error);
        }
    };
    login: RequestHandler = async (req, res, next) => {
    try {
        const result = await this.loginUserUseCase.execute(req.body);

        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result,
        });
    } catch (error) {
        next(error);
    }
};
}

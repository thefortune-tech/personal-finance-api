import type { Request, Response, NextFunction } from "express";

import type { CreateAccountRequest } from "../create-account.validator.js";
import type { CreateAccountUseCase } from "../../../application/use-cases/create-account.use-case.js";


export class AccountController {
    constructor(
        private readonly createAccountUseCase: CreateAccountUseCase,
    ) {}

    create = async (
        req: Request<{}, {}, CreateAccountRequest>,
        res: Response,
        next: NextFunction,
    ): Promise<void> => {
        try {
            const userId = res.locals.userId as string;

            const account = await this.createAccountUseCase.execute(
                req.body,
                userId,
            );

            res.status(201).json({
                success: true,
                message: "Account created successfully",
                data: account,
            });
        } catch (error) {
            next(error);
        }
    };
}
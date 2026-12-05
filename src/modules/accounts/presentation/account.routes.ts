import { Router } from "express";



import { PrismaAccountRepository } from "../application/ports/infrastructure/repositories/prisma-account.repository.js";

import { CreateAccountUseCase } from "../application/use-cases/create-account.use-case.js";
import { AccountController } from "./validators/controllers/account.controller.js";

import { createAccountSchema } from "./validators/create-account.validator.js";

import { validateRequest } from "../../../shared/middleware/validate-request.js";

import authMiddleware from "../../../shared/middleware/auth.middleware.js";

const router =Router();

const accountRepository=new PrismaAccountRepository();
const createAccountUseCase=new CreateAccountUseCase(accountRepository);
const accountController=new AccountController(createAccountUseCase);

router.post(
    "/",
    authMiddleware,
    validateRequest(createAccountSchema),
    accountController.create,
);
export default router;
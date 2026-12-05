import { z } from "zod";

export const createAccountSchema = z.object({
    name: z.string().trim().min(1, "Account name is required"),

    type: z.enum(["BANK", "CASH", "SAVINGS"]),

    currency: z.string().trim().length(3).default("NGN"),

    openingBalance: z.number().nonnegative().default(0),
});

export type CreateAccountRequest = z.infer<typeof createAccountSchema>;
import type { AccountType } from "../../../../generated/prisma/client.js";

export type CreateAccountData = {
    name: string;
    type: AccountType;
    currency: string;
    openingBalance: number;
    userId: string;
};

export type AccountRecord = {
    id: string;
    name: string;
    type: AccountType;
    currency: string;
    openingBalance: number;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
};

export interface AccountRepository {
    create(data: CreateAccountData): Promise<AccountRecord>;

    findById(id: string, userId: string): Promise<AccountRecord | null>;

    findByUserId(userId: string): Promise<AccountRecord[]>;
}
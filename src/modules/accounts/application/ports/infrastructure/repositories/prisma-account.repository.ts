import {prisma} from "../../../../../../lib/prisma.js";

import type {
    AccountRepository,
    CreateAccountData,
    AccountRecord,
} from "../../../../application/ports/account.repository.js";

export class PrismaAccountRepository implements AccountRepository{
    async create(data: CreateAccountData): Promise<AccountRecord> {
        const account=await prisma.account.create({
            data,
        });
        return{
            ...account,
            openingBalance:account.openingBalance.toNumber(),
        };
    }
    async findById(id: string, userId: string): Promise<AccountRecord | null> {
        const account=await prisma.account.findFirst({
            where:{
                id,
                userId,
            }
        });
        if(!account){
            return null;
        }
        return {
            ...account,
            openingBalance:account.openingBalance.toNumber(),
        };
    }
    async findByUserId(userId: string): Promise<AccountRecord[]> {
        const account=await prisma.account.findMany({
            where:{
                userId,
            },
            orderBy:{
                createdAt:"desc",
            }
        });
        return account.map((account)=>({
            ...account,
            openingBalance:account.openingBalance.toNumber(),
        }));
    }
}
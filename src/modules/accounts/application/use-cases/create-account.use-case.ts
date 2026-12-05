import type {
    AccountRepository,
    AccountRecord,
} from "../ports/account.repository.js";

export type CreateAccountInput = {
    name: string;
    type: AccountRecord["type"];
    currency?: string;
    openingBalance?: number;
};

export class CreateAccountUseCase {
    constructor(
        private readonly accountRepository: AccountRepository,
    ) {}

    async execute(
        input: CreateAccountInput,
        userId: string,
    ): Promise<AccountRecord> {
        return this.accountRepository.create({
            name: input.name,
            type: input.type,
            currency: input.currency ?? "NGN",
            openingBalance: input.openingBalance ?? 0,
            userId,
        });
    }
}
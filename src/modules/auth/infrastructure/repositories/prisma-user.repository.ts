
import { prisma } from "../../../../lib/prisma.js";

import type {
  CreateUserData,
  UserRecord,
  UserRepository,
} from "../../application/ports/user.repository.js";

export class PrismaUserRepository implements UserRepository {
  async findByEmail(email: string): Promise<UserRecord | null> {
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    return user;
  }

  async create(data: CreateUserData): Promise<UserRecord> {
    const user = await prisma.user.create({
      data,
    });

    return user;
  }
}

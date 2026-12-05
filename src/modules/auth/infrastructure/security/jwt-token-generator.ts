
import jwt from "jsonwebtoken";

import type { TokenGenerator } from "../../application/ports/token-generator.js";

export class JwtTokenGenerator implements TokenGenerator {
    generate(userId: string): string {
        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("JWT_SECRET is not configured");
        }

        return jwt.sign(
            { sub: userId },
            secret,
            { expiresIn: "15m" },
        );
    }
}

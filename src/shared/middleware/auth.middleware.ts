
import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";

interface AuthenticatedTokenPayload {
    sub: string;
}

const authMiddleware: RequestHandler = (req, res, next) => {
    try {
        const authorizationHeader = req.headers.authorization;

        if (!authorizationHeader || !authorizationHeader.startsWith("Bearer ")) {
            res.status(401).json({
                success: false,
                message: "Authentication token is required",
            });
            return;
        }

        const token = authorizationHeader.split(" ")[1];

        if (!token) {
            res.status(401).json({
                success: false,
                message: "Authentication token is required",
            });
            return;
        }

        const secret = process.env.JWT_SECRET;

        if (!secret) {
            throw new Error("JWT_SECRET is not configured");
        }

        const decoded = jwt.verify(token, secret);

        if (
            typeof decoded === "string" ||
            typeof decoded.sub !== "string" ||
            decoded.sub.length === 0
        ) {
            res.status(401).json({
                success: false,
                message: "Invalid authentication token",
            });
            return;
        }

        const payload: AuthenticatedTokenPayload = {
            sub: decoded.sub,
        };

        res.locals.userId = payload.sub;

        next();
    } catch (error) {
        if (
            error instanceof jwt.JsonWebTokenError ||
            error instanceof jwt.TokenExpiredError
        ) {
            res.status(401).json({
                success: false,
                message: "Invalid or expired authentication token",
            });
            return;
        }

        next(error);
    }
};

export default authMiddleware;

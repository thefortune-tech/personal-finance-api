import express from "express";
import errorMiddleare from "./shared/middleware/error.middleware.js";
import notFoundMiddleware from "./shared/middleware/not-found.middleware.js";
import authRouter from "./modules/auth/presentation/auth.routes.js";
import authMiddleware from "./shared/middleware/auth.middleware.js";
import accountRoutes from "./modules/accounts/presentation/account.routes.js";
const app=express();

app.use(express.json());

app.use("/api/v1/auth", authRouter);
app.use("api/v1/accounts", accountRoutes);
app.get("/health", (_req,res)=>{
    res.status(200).json({
        status:"ok",
        message:"Personal Finance API is running",
        timesstamp:new Date().toISOString(),
    });
});
app.get(
    "/api/v1/protected",
    authMiddleware,
    (_req, res) => {
        res.status(200).json({
            success: true,
            message: "You have accessed a protected route",
            data: {
                userId: res.locals.userId,
            },
        });
    },
);
app.use(notFoundMiddleware)
app.use(errorMiddleare);
export default app;
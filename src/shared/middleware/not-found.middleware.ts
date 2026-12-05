import type { RequestHandler } from "express";
import { AppError } from "../errors/app-error.js";

const notFoundMiddleware :RequestHandler=(
    req,
    _res,
    next,
) =>{
    next(new AppError(`Route ${req.method} ${req.originalUrl} not found`, 404))
};

export default notFoundMiddleware;
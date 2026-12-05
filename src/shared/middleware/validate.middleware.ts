import type { RequestHandler } from "express";

import type { ZodType } from "zod";

import { AppError } from "../errors/app-error.js";


const validateMiddleware = (schema:ZodType):RequestHandler=>{
    return (req,  res, next)=>{
        const result=schema.safeParse(req.body);

        if(!result.success){
            const message=result.error.issues
            .map((issue)=>issue.message)
            .join(",");

            next(new AppError(message, 400));
            return;
        }
        res.locals.validatedBody=result.data;
        next();
    }

}

export default validateMiddleware
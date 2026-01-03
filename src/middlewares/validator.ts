import type { NextFunction, Request, Response } from "express"
import { ZodError, type ZodObject } from "zod"
import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiError } from "../utils/ApiError.js"
import { HttpStatus } from "../constants.js"

export const validator = (schema: ZodObject) => {
    return asyncHandler(async (req: Request, res: Response, next: NextFunction) => {

        try {
            await schema.parseAsync(req.body)
            next();
        } catch (error) {
            if(error instanceof ZodError){
                const errorMessage = error.issues[0]?.message;
                return res.status(HttpStatus.BAD_REQUEST).json(new ApiError(errorMessage!)) 
            }
        }
        
    })
}
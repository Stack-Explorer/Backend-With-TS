import rateLimit from "express-rate-limit";
import { responseHandler } from "../utils/responseHandler.js";
import { HttpStatus } from "../constants.js";
import { ApiError } from "../utils/ApiError.js";

export const limiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    limit : 5,
    message : 'Too Many Requests , Try after 10 minutes',
    handler : (req,res,next) => {
        next(responseHandler(res,HttpStatus.TOO_MANY_REQUESTS,new ApiError(`Too Many Requests , Try after 10 mins`)))
    }
})
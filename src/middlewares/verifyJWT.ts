import { asyncHandler } from "../utils/asyncHandler.js";
import type { Request, Response, NextFunction } from "express";
import { responseHandler } from "../utils/responseHandler.js";
import { HttpStatus } from "../constants.js";
import { ApiError } from "../utils/ApiError.js";
import jwt, { type JwtPayload } from "jsonwebtoken"
import { User } from "../models/user/user.model.js";
import { type IUser } from "../models/user/interface.js";

interface IDecodedToken extends JwtPayload {
    _id: string
}

export const verifyJWT = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {

    const { refreshToken } = req.cookies;

    if (!refreshToken) {
        return responseHandler(res, HttpStatus.UNAUTHORIZED, new ApiError(`Unauthorized`))
    }

    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET!) as IDecodedToken

    if (!decoded) {
        return responseHandler(res, HttpStatus.UNAUTHORIZED, new ApiError(`Unauthorized`))
    }

    const user = await User.findById(decoded._id).select("-__v").lean();

    req.user = user as IUser;
    next()
})
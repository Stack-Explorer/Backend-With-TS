import { HttpStatus } from "../constants.js";
import { User } from "../models/user/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import type { Request, Response } from "express";
import { responseHandler } from "../utils/responseHandler.js";
import { sendTokenResponse } from "../services/sendTokenResponse.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import type { HydratedDocument } from "mongoose";
import type { IUser } from "../models/user/interface.js";

export const signup = asyncHandler(async (req: Request, res: Response) => {
    const { email, password, username,role } = req.body;

    const duplicateField = await User.existsByEmailOrUsername({ email, username });

    if (duplicateField) {
        return responseHandler(res, HttpStatus.BAD_REQUEST, new ApiError(`${duplicateField} already exists`))
    }

    let user = await User.create({ email, password, username,role });

    return sendTokenResponse(user, res, "User Created Successfully", HttpStatus.CREATED);
})

export const login = asyncHandler(async (req: Request, res: Response) => {
    const { email, password,role } = req.body

    const user = await User.checkUserCredentials({ email, password }) as HydratedDocument<IUser> | null

    if (!user) return responseHandler(res, HttpStatus.UNAUTHORIZED, new ApiError(`Inavlid Credentials`))

    return sendTokenResponse(user, res, "User Logged In Successfully", HttpStatus.OK);
})

export const getUser = asyncHandler(async (req: Request, res: Response) => {
    return responseHandler(res, HttpStatus.OK, new ApiResponse(`User Authenticated`, HttpStatus.OK, req.user))
})
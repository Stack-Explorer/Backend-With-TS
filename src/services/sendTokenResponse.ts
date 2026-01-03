import type { IUser } from "../models/user.model.js";
import type { Response } from "express";
import { cookieOptions } from "../constants.js";
import { responseHandler } from "../utils/responseHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export function sendTokenResponse(doc: IUser, res: Response, message: string, statusCode: number) {
    const token = doc.generateRefreshToken();
    res.cookie("refreshToken", token, cookieOptions);
    const { password: _, ...safeUser } = doc.toObject()
    return responseHandler(res, statusCode, new ApiResponse(message, statusCode, safeUser))
}
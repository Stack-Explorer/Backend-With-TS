// return res.status(HttpStatus.BAD_REQUEST).json(new ApiError(`${duplicateField} field already exists`))
import type { Response } from "express"

export function responseHandler<T extends object>(res: Response, statusCode: number, reponseInstance: T): Response {
    return res.status(statusCode).json(reponseInstance)
}
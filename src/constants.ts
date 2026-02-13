import type { CookieOptions } from "express";

export const DB_NAME = "IMS";
export const HttpStatus = {
    OK: 200,
    CREATED: 201,
    NO_CONTENT : 204,
    BAD_REQUEST: 400, // sever copuld not understand request due to incorrect request syntax,
    UNAUTHORIZED: 401, // Needs Authentication
    PAYMENT_REQUIRED: 402, // Paymnet Required
    FORBIDDEN: 403, // Authentiacted but not authorized
    NOT_FOUND: 404, // Requested Resource not found,
    TOO_MANY_REQUESTS : 429,
    INTERNAL_SERVER_ERROR: 500, // Server Crahsed
    SERVICE_UNAVAILABLE: 503 // Server Temperory Closed
}
export const cookieOptions: CookieOptions = {
    httpOnly: true, // Prevents JS from accessing the cookie (XSS protection)
    secure: process.env.NODE_ENV === "production", // Only sends over HTTPS in production
    sameSite: "lax", // Protects against CSRF
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds
} as const;
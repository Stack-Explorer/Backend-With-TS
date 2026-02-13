import { IUser } from "../models/user/user.model.ts";

declare global {
    namespace Express {
        interface Request {
            user?:IUser
        }
    }
}
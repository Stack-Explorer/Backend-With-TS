import type { Document } from "mongoose";
import type { Model } from "mongoose";

export interface IUser extends Document {
    email: string,
    username: string,
    password: string,
    firstName: string,
    lastName: string,
    driverLicenseImage: string,
    role: 'driver' | 'admin',
    generateRefreshToken(): string
}

export interface IUserModel extends Model<IUser> {
    existsByEmailOrUsername({ email, username }: { email: string, username: string }): Promise<string | null>; // User Model
    checkUserCredentials({ email, password }: { email: string, password: string }): Promise<IUser | null>;
}


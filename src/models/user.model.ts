import { Schema, Document, model, Model } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export interface IUser extends Document {
    email: string,
    username: string,
    password: string,
    generateRefreshToken(): string // user document
}

interface IUserModel extends Model<IUser> {
    existsByEmailOrUsername({ email, username }: { email: string, username: string }): Promise<string | null>; // User Model
    checkUserCredentials({ email, password }: { email: string, password: string }): Promise<IUser | null>;
}

const validationObj = {
    type: String,
    required: true,
    trim: true,
}

const userSchema = new Schema<IUser>({
    email: {
        ...validationObj,
        unique: true
    },
    username: {
        ...validationObj,
        unique: true
    },
    password: {
        ...validationObj,
        select: false
    }
},
    { versionKey: false }
);

userSchema.index({ email: 1, username: 1 })

userSchema.statics.existsByEmailOrUsername = async function ({ email, username }) {
    const user = await this.findOne({ $or: [{ email }, { username }] }).lean();
    if (user) {
        return user.email === email ? "email" : "username";
    }
    return null;
};

userSchema.statics.checkUserCredentials = async function ({ email, password }) {
    const user = await this.findOne({ email }).select("+password").lean();
    if (!user) return null;
    const isPassCorrect = await bcrypt.compare(password, user.password)
    if (!isPassCorrect) return null;
    return user;
}

userSchema.pre<IUser>('save', async function () {
    if (!this.isModified("password")) return
    this.password = await bcrypt.hash(this.password, 10)
})

userSchema.methods.generateRefreshToken = function (): string {
    return jwt.sign({ _id: this._id }, process.env.REFRESH_TOKEN_SECRET!, { expiresIn: "7d" })
}

export const User = model<IUser, IUserModel>('User', userSchema, 'users')
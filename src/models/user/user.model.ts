import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { type IUser, type IUserModel } from "./interface.js";
import { authValidationObj, driverValidationObj } from "./constant.js";

const userSchema = new Schema<IUser>({
    email: {
        ...authValidationObj,
        unique: true
    },
    username: {
        ...authValidationObj,
        unique: true
    },
    password: {
        ...authValidationObj,
        select: false
    },
    firstName: {
        ...driverValidationObj
    },
    lastName: {
        ...driverValidationObj
    },
    driverLicenseImage: {
        ...driverValidationObj,
    },
    role: {
        type: String,
        enum: ['driver', 'admin'],
        required: true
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

userSchema.pre('save', async function () {
    if (!this.isModified("password")) return
    this.password = await bcrypt.hash(this.password, 10)
})

userSchema.methods.generateRefreshToken = function (): string {
    return jwt.sign({ _id: this._id }, process.env.REFRESH_TOKEN_SECRET!, { expiresIn: "7d" })
}

export const User = model<IUser, IUserModel>('User', userSchema, 'users')
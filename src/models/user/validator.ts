import type { IUser } from "./interface.js";

export function validateDriver(this: IUser): boolean {
    return this.role === 'driver'
}
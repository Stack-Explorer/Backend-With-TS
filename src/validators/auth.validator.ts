import z from "zod";

// {email,password,username}

export const signupSchema = z.object({
    email: z.email("Invalid Email Format"),
    password: z.string("Password should be string").trim().min(6, "Password should be atleast 6 characters long").max(12, "Password cannot be greater than 12 charcters"),
    username: z.string("Username should be string").trim().min(1, "Should be atleast 1 character long").max(10, "Cannot be greate than 10 characters")
})

export const loginSchema = signupSchema.pick({
    email : true,
    password : true
})
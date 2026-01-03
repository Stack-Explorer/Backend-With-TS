import express from "express"
import helmet from "helmet";
import cookieParser from "cookie-parser";
import authRoutes from "./router/auth.route.js"
import { limiter } from "./middlewares/rateLimiter.js";

const app = express();

app.use(limiter);
app.use(helmet());
app.use(cookieParser())
app.use(express.json({limit : "16kb"}))
app.use(express.urlencoded({ extended: true, limit: "16kb" }))

app.use('/auth',authRoutes)

export { app }
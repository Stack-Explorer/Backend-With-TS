import express from "express";
import { validator } from "../middlewares/validator.js";
import { loginSchema, signupSchema } from "../validators/auth.validator.js";
import { getUser, login, signup } from "../controllers/auth.controller.js";
import { verifyJWT } from "../middlewares/verifyJWT.js";

const router = express.Router()

router.route('/signup').post(validator(signupSchema),signup);
router.route('/login').post(validator(loginSchema),login);
router.route('/verify-user').get(verifyJWT,getUser)

export default router
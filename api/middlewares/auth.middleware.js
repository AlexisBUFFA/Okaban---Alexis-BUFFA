import Joi from "joi";
import { checkBody } from "../utils/common.util.js";

export function validateUserCreation(req, res, next) {
    const createUserSchema = Joi.object({
        username: Joi.string().required(),
        password: Joi.string().min(4).max(100).required(),
        confirmPassword: Joi.string().valid(Joi.ref('password')).required()
    });
    checkBody(createUserSchema, req.body, res, next);
}

export function validateUserLogin(req, res, next) {
    const authSchema = Joi.object({
        username: Joi.string().required(),
        password: Joi.string().min(4).max(100).required()
    });
    checkBody(authSchema, req.body, res, next);
}

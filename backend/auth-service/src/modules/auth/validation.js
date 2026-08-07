const Joi = require("joi");

const registerSchema = Joi.object({
    firstName: Joi.string()
        .trim()
        .min(2)
        .max(50)
        .required(),

    lastName: Joi.string()
        .trim()
        .min(2)
        .max(50)
        .required(),

    email: Joi.string()
        .email()
        .lowercase()
        .required(),

    password: Joi.string()
        .min(8)
        .max(20)
        .pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/
        )
        .required()
        .messages({
            "string.pattern.base":
                "Password must contain uppercase, lowercase, number and special character."
        }),

    phone: Joi.string()
        .pattern(/^[6-9]\d{9}$/)
        .required(),

    role: Joi.string()
        .valid("ADMIN", "LIBRARIAN")
        .required()
});

const loginSchema = Joi.object({
    email: Joi.string()
        .email()
        .lowercase()
        .required(),

    password: Joi.string()
        .required()
});

const updateProfileSchema = Joi.object({
    firstName: Joi.string()
        .trim()
        .min(2)
        .max(50),

    lastName: Joi.string()
        .trim()
        .min(2)
        .max(50),

    phone: Joi.string()
        .pattern(/^[6-9]\d{9}$/),

    avatar: Joi.string()
        .uri()
        .allow(null, "")
}).min(1);

module.exports = {
    registerSchema,
    loginSchema,
    updateProfileSchema
};
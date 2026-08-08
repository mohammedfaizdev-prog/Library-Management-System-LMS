const Joi = require("joi");

const createMemberSchema = Joi.object({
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
        .required(),

    phone: Joi.string()
        .trim()
        .min(10)
        .max(15)
        .optional(),

    membershipNumber: Joi.string()
        .trim()
        .required(),

    address: Joi.string()
        .trim()
        .allow("")
        .optional(),
});

const updateMemberSchema = Joi.object({
    firstName: Joi.string()
        .trim()
        .min(2)
        .max(50),

    lastName: Joi.string()
        .trim()
        .min(2)
        .max(50),

    email: Joi.string()
        .email(),

    phone: Joi.string()
        .trim()
        .min(10)
        .max(15),

    membershipNumber: Joi.string()
        .trim(),

    address: Joi.string()
        .trim()
        .allow(""),
}).min(1);

module.exports = {
    createMemberSchema,
    updateMemberSchema,
};
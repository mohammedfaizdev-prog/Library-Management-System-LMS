const Joi = require("joi");

const createPublisherSchema = Joi.object({
    name: Joi.string()
        .min(2)
        .max(100)
        .required(),

    description: Joi.string()
        .allow("")
        .optional(),

    website: Joi.string()
        .uri()
        .allow("")
        .optional(),

    email: Joi.string()
        .email()
        .allow("")
        .optional(),

    phone: Joi.string()
        .pattern(/^[0-9]{10}$/)
        .allow("")
        .optional(),
});

const updatePublisherSchema = Joi.object({
    name: Joi.string()
        .min(2)
        .max(100)
        .optional(),

    description: Joi.string()
        .allow("")
        .optional(),

    website: Joi.string()
        .uri()
        .allow("")
        .optional(),

    email: Joi.string()
        .email()
        .allow("")
        .optional(),

    phone: Joi.string()
        .pattern(/^[0-9]{10}$/)
        .allow("")
        .optional(),
});

module.exports = {
    createPublisherSchema,
    updatePublisherSchema,
};
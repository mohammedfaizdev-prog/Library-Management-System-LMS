const Joi = require("joi");

const createAuthorSchema = Joi.object({
    firstName: Joi.string().trim().required(),

    lastName: Joi.string().trim().required(),

    biography: Joi.string().allow("").optional(),
});

const updateAuthorSchema = Joi.object({
    firstName: Joi.string().trim().optional(),

    lastName: Joi.string().trim().optional(),

    biography: Joi.string().allow("").optional(),
});

module.exports = {
    createAuthorSchema,
    updateAuthorSchema,
};
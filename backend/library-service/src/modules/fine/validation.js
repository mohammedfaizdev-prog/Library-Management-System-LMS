const Joi = require("joi");

const borrowingIdSchema = Joi.object({
    id: Joi.string()
        .uuid()
        .required(),
});

module.exports = {
    borrowingIdSchema,
};
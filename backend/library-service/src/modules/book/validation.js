const Joi = require("joi");

exports.createBookSchema = Joi.object({
    isbn: Joi.string().required(),

    title: Joi.string().required(),

    description: Joi.string().allow("", null),

    language: Joi.string().allow("", null),

    edition: Joi.string().allow("", null),

    publicationYear: Joi.number()
        .integer()
        .min(1000)
        .max(new Date().getFullYear())
        .allow(null),

    pages: Joi.number()
        .integer()
        .positive()
        .allow(null),

    price: Joi.number()
        .min(0)
        .allow(null),

    shelfLocation: Joi.string()
        .allow("", null),

    coverImage: Joi.string()
        .allow("", null),

    totalCopies: Joi.number()
        .integer()
        .min(1)
        .required(),

    availableCopies: Joi.number()
        .integer()
        .min(0)
        .required(),

    categoryId: Joi.string().uuid().required(),

    publisherId: Joi.string().uuid().required(),

    authorIds: Joi.array()
        .items(Joi.string().uuid())
        .min(1)
        .required()
});

exports.updateBookSchema = exports.createBookSchema.fork(
    [
        "isbn",
        "title",
        "totalCopies",
        "availableCopies",
        "categoryId",
        "publisherId",
        "authorIds"
    ],
    (schema) => schema.optional()
);
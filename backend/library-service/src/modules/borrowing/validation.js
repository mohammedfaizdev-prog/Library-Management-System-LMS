const Joi = require("joi");

const createBorrowingSchema = Joi.object({
    memberId: Joi.string().uuid().required(),

    bookId: Joi.string().uuid().required(),

    dueDate: Joi.date().greater("now").required(),

    remarks: Joi.string()
        .allow("")
        .optional(),
});

const updateBorrowingSchema = Joi.object({
    dueDate: Joi.date()
        .greater("now")
        .optional(),

    remarks: Joi.string()
        .allow("")
        .optional(),

    status: Joi.string()
        .valid("BORROWED", "RETURNED", "OVERDUE")
        .optional(),
});

module.exports = {
    createBorrowingSchema,
    updateBorrowingSchema,
};
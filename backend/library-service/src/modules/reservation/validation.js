const Joi = require("joi");

const createReservationSchema = Joi.object({
    memberId: Joi.string().uuid().required(),

    bookId: Joi.string().uuid().required(),
});

const updateReservationSchema = Joi.object({
    status: Joi.string()
        .valid("PENDING", "CANCELLED")
        .required(),
});

module.exports = {
    createReservationSchema,
    updateReservationSchema,
};
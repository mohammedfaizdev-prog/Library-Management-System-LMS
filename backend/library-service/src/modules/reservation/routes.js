const express = require("express");

const controller = require("./controller");

const validate = require(
    "../../../../shared/middleware/validation.middleware"
);

const authenticate = require(
    "../../../../shared/middleware/auth.middleware"
);

const authorize = require(
    "../../../../shared/middleware/role.middleware"
);

const {
    createReservationSchema,
    updateReservationSchema,
} = require("./validation");

const router = express.Router();

router.use(authenticate);

router.post(
    "/",
    authorize("ADMIN"),
    validate(createReservationSchema),
    controller.createReservation
);

router.get(
    "/",
    authorize("ADMIN"),
    controller.getAllReservations
);

router.get(
    "/:id",
    authorize("ADMIN"),
    controller.getReservationById
);

router.put(
    "/:id",
    authorize("ADMIN"),
    validate(updateReservationSchema),
    controller.updateReservation
);

router.patch(
    "/:id/cancel",
    authorize("ADMIN"),
    controller.cancelReservation
);

router.delete(
    "/:id",
    authorize("ADMIN"),
    controller.deleteReservation
);

module.exports = router;
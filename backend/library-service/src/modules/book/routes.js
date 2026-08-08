const express = require("express");

const controller = require("./controller");

const authMiddleware =
    require("../../../../shared/middleware/auth.middleware");

const roleMiddleware =
    require("../../../../shared/middleware/role.middleware");

const validate =
    require("../../../../shared/middleware/validation.middleware");

const {
    createBookSchema,
    updateBookSchema,
} = require("./validation");

const router = express.Router();

router.use(authMiddleware);

router.post(
    "/",
    roleMiddleware("ADMIN"),
    validate(createBookSchema),
    controller.create
);

router.get(
    "/",
    controller.getAll
);

router.get(
    "/:id",
    controller.getById
);

router.put(
    "/:id",
    roleMiddleware("ADMIN"),
    validate(updateBookSchema),
    controller.update
);

router.delete(
    "/:id",
    roleMiddleware("ADMIN"),
    controller.delete
);

module.exports = router;
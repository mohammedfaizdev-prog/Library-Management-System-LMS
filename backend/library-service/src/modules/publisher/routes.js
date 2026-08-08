const express = require("express");

const controller = require("./controller");

const {
    createPublisherSchema,
    updatePublisherSchema,
} = require("./validation");

const validate = require("../../../../shared/middleware/validation.middleware");
const authMiddleware = require("../../../../shared/middleware/auth.middleware");
const roleMiddleware = require("../../../../shared/middleware/role.middleware");

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    roleMiddleware("ADMIN"),
    validate(createPublisherSchema),
    controller.create.bind(controller)
);

router.get(
    "/",
    authMiddleware,
    controller.getAll.bind(controller)
);

router.get(
    "/:id",
    authMiddleware,
    controller.getById.bind(controller)
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    validate(updatePublisherSchema),
    controller.update.bind(controller)
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    controller.delete.bind(controller)
);

module.exports = router;
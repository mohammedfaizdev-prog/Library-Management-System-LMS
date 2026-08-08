const express = require("express");

const controller = require("./controller");

const {
    createAuthorSchema,
    updateAuthorSchema,
} = require("./validation");

const validate = require("../../../../shared/middleware/validation.middleware");

const authMiddleware = require("../../../../shared/middleware/auth.middleware");

const roleMiddleware = require("../../../../shared/middleware/role.middleware");

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    roleMiddleware("ADMIN"),
    validate(createAuthorSchema),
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
    validate(updateAuthorSchema),
    controller.update.bind(controller)
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("ADMIN"),
    controller.delete.bind(controller)
);

module.exports = router;
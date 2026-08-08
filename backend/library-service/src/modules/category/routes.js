const express = require("express");

const controller = require("./controller");

const {
    createCategorySchema,
    updateCategorySchema,
} = require("./validation");

const validate = require("../../../../shared/middleware/validation.middleware");
const authMiddleware = require("../../../../shared/middleware/auth.middleware");
const authorize = require("../../../../shared/middleware/role.middleware");

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    authorize("ADMIN"),
    validate(createCategorySchema),
    controller.create.bind(controller)
);

router.get(
    "/",
    authMiddleware,
    authorize("ADMIN", "LIBRARIAN"),
    controller.getAll.bind(controller)
);

router.get(
    "/:id",
    authMiddleware,
    authorize("ADMIN", "LIBRARIAN"),
    controller.getById.bind(controller)
);

router.put(
    "/:id",
    authMiddleware,
    authorize("ADMIN"),
    validate(updateCategorySchema),
    controller.update.bind(controller)
);

router.delete(
    "/:id",
    authMiddleware,
    authorize("ADMIN"),
    controller.delete.bind(controller)
);

module.exports = router;
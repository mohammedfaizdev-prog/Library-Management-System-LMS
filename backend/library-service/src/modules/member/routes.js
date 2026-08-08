const express = require("express");

const controller = require("./controller");

const {
    createMemberSchema,
    updateMemberSchema,
} = require("./validation");

const validate = require("../../../../shared/middleware/validation.middleware");
const auth = require("../../../../shared/middleware/auth.middleware");
const role = require("../../../../shared/middleware/role.middleware");

const router = express.Router();

router.use(auth);

router.post(
    "/",
    role("ADMIN"),
    validate(createMemberSchema),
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
    role("ADMIN"),
    validate(updateMemberSchema),
    controller.update
);

router.delete(
    "/:id",
    role("ADMIN"),
    controller.delete
);

module.exports = router;
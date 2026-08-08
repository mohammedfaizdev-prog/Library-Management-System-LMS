const express = require("express");

const controller = require("./controller");
const validate = require("../../../../shared/middleware/validation.middleware");
const authenticate = require("../../../../shared/middleware/auth.middleware");
const authorize = require("../../../../shared/middleware/role.middleware");

const {
    createBorrowingSchema,
    updateBorrowingSchema,
} = require("./validation");

const router = express.Router();

router.use(authenticate);

router.post(
    "/",
    authorize("ADMIN"),
    validate(createBorrowingSchema),
    controller.createBorrowing
);

router.get(
    "/",
    authorize("ADMIN"),
    controller.getAllBorrowings
);

router.get(
    "/:id",
    authorize("ADMIN"),
    controller.getBorrowingById
);

router.put(
    "/:id",
    authorize("ADMIN"),
    validate(updateBorrowingSchema),
    controller.updateBorrowing
);

router.patch(
    "/:id/return",
    authorize("ADMIN"),
    controller.returnBook
);

router.delete(
    "/:id",
    authorize("ADMIN"),
    controller.deleteBorrowing
);

module.exports = router;
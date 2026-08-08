const express = require("express");

const controller = require("./controller");

const authenticate = require("../../../../shared/middleware/auth.middleware");
const authorize = require("../../../../shared/middleware/role.middleware");

const router = express.Router();

router.use(authenticate);

router.get(
    "/",
    authorize("ADMIN"),
    controller.getAllFines
);

router.get(
    "/:id",
    authorize("ADMIN"),
    controller.getFineByBorrowingId
);

router.patch(
    "/:id/calculate",
    authorize("ADMIN"),
    controller.calculateFine
);

router.patch(
    "/:id/waive",
    authorize("ADMIN"),
    controller.waiveFine
);

module.exports = router;
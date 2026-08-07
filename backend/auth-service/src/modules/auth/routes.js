const express = require("express");

const controller = require("./controller");
const {
    registerSchema,
    loginSchema,
} = require("./validation");

const validate = require("../../../../shared/middleware/validate.middleware");

const router = express.Router();

router.post(
    "/register",
    validate(registerSchema),
    controller.register.bind(controller)
);

router.post(
    "/login",
    validate(loginSchema),
    controller.login.bind(controller)
);

module.exports = router;
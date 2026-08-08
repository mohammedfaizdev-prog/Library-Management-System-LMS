const express = require("express");

const controller = require("./controller");

const {
    registerSchema,
    loginSchema,
    updateProfileSchema,
} = require("./validation");

const validate = require("../../../../shared/middleware/validation.middleware");
const authMiddleware = require("../../../../shared/middleware/auth.middleware");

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

router.get(
    "/profile",
    authMiddleware,
    controller.profile.bind(controller)
);

router.put(
    "/profile",
    authMiddleware,
    validate(updateProfileSchema),
    controller.updateProfile.bind(controller)
);

module.exports = router;
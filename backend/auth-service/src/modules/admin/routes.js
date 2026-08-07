const express = require("express");

const authMiddleware =
require("../../../../shared/middleware/auth.middleware");

const authorize =
require("../../../../shared/middleware/role.middleware");

const router = express.Router();

router.get(
    "/dashboard",
    authMiddleware,
    authorize("ADMIN"),
    (req, res) => {

        res.json({
            success: true,
            message: "Welcome Admin",
            user: req.user.email
        });

    }
);

module.exports = router;
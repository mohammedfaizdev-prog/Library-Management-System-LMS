const { Prisma } = require("../../../database/generated/client");

const errorMiddleware = (err, req, res, next) => {

    console.error(err);

    // Prisma unique constraint
    if (
        err.code === "P2002"
    ) {
        return res.status(409).json({
            success: false,
            message: "Resource already exists.",
        });
    }

    // Validation / Business errors
    if (err.message) {
        return res.status(400).json({
            success: false,
            message: err.message,
        });
    }

    // Unknown errors
    return res.status(500).json({
        success: false,
        message: "Internal Server Error",
    });
};

module.exports = errorMiddleware;
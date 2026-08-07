const { verifyToken } = require("../utils/jwt");
const prisma = require("../config/prisma");

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        console.log("Authorization Header:", authHeader);

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access token is missing.",
            });
        }

        const token = authHeader.split(" ")[1];
        console.log("Token:", token);

        const decoded = verifyToken(token);
        console.log("Decoded:", decoded);

        const user = await prisma.user.findFirst({
            where: {
                id: decoded.id,
                isDeleted: false,
            },
            include: {
                role: true,
            },
        });

        console.log("User:", user);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid token.",
            });
        }

        req.user = user;
        next();

    } catch (error) {
        console.error("AUTH ERROR:", error);

        return res.status(401).json({
            success: false,
            message: "Unauthorized.",
        });
    }
};

module.exports = authMiddleware;
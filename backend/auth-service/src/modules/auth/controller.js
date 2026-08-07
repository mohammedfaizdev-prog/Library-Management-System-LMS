const authService = require("./service");

class AuthController {
    async register(req, res, next) {
        try {
            const result = await authService.registerUser(req.validatedBody);

            return res.status(201).json({
                success: true,
                message: "User registered successfully.",
                data: {
                    user: result.user,
                    accessToken: result.token,
                },
            });
        } catch (error) {
            next(error);
        }
    }

    async login(req, res, next) {
        try {
            const result = await authService.loginUser(req.validatedBody);

            return res.status(200).json({
                success: true,
                message: "Login successful.",
                data: {
                    user: result.user,
                    accessToken: result.token,
                },
            });
        } catch (error) {
            next(error);
        }
    }

    async profile(req, res, next) {
        try {
            const user = await authService.getProfile(req.user.id);

            return res.status(200).json({
                success: true,
                data: user,
            });
        } catch (error) {
            next(error);
        }
    }

    async updateProfile(req, res, next) {
        try {
            const user = await authService.updateProfile(
                req.user.id,
                req.validatedBody
            );

            return res.status(200).json({
                success: true,
                message: "Profile updated successfully.",
                data: user,
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new AuthController();
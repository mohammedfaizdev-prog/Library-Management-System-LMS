

const authRepository = require("./repository");
const roleRepository = require("../roles/repository");

const {
    hashPassword,
    comparePassword,
} = require("../../../../shared/utils/bcrypt");

const {
    generateToken,
} = require("../../../../shared/utils/jwt");

const { toUserResponse } = require("../../../../shared/utils/user.mapper");

class AuthService {

    async registerUser(userData) {

        // Check existing user
        const existingUser =
            await authRepository.findUserByEmail(userData.email);

        if (existingUser) {
            throw new Error("User already exists.");
        }

        // Find role
        const role =
            await roleRepository.findRoleByName(userData.role);

        if (!role) {
            throw new Error("Invalid role.");
        }

        // Hash password
        const hashedPassword =
            await hashPassword(userData.password);

        // Create user
        const user =
            await authRepository.createUser({
                firstName: userData.firstName,
                lastName: userData.lastName,
                email: userData.email,
                password: hashedPassword,
                phone: userData.phone,
                roleId: role.id,
            });

        // Generate JWT
        const token = generateToken({
            id: user.id,
            email: user.email,
            role: role.name,
        });

        return {
            user: toUserResponse(user),
            token,
        };
    }

    async loginUser(credentials) {

        const user =
            await authRepository.findUserByEmail(
                credentials.email
            );

        if (!user) {
            throw new Error("Invalid email or password.");
        }

        const validPassword =
            await comparePassword(
                credentials.password,
                user.password
            );

        if (!validPassword) {
            throw new Error("Invalid email or password.");
        }

        await authRepository.updateLastLogin(user.id);

        const token = generateToken({
            id: user.id,
            email: user.email,
            role: user.role.name,
        });

        delete user.password;

        return {
            user: toUserResponse(user),
            token,
        };
    }

    async getProfile(userId) {
        const user =
            await authRepository.findUserById(userId);

        if (!user) {
            throw new Error("User not found.");
        }

        return toUserResponse(user);
    }

    async updateProfile(userId, data) {

    const user =
        await authRepository.updateUserProfile(
            userId,
            {
                firstName: data.firstName,
                lastName: data.lastName,
                phone: data.phone,
                avatar: data.avatar
            }
        );

    return toUserResponse(user);
}

}


module.exports = new AuthService();
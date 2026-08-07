const prisma = require("../../../../shared/config/prisma");

class AuthRepository {
    async findUserByEmail(email) {
        return await prisma.user.findFirst({
            where: {
                email,
                isDeleted: false,
            },
            include: {
                role: true,
            },
        });
    }

    async findUserById(id) {
        return await prisma.user.findFirst({
            where: {
                id,
                isDeleted: false,
            },
            include: {
                role: true,
            },
        });
    }


async createUser(userData) {
    return await prisma.user.create({
        data: userData,
        include: {
            role: true,
        },
    });
}

async updateLastLogin(id) {
    return await prisma.user.update({
        where: { id },
        data: {
            lastLogin: new Date(),
        },
    });
}

async updateUserProfile(id, data) {
    return await prisma.user.update({
        where: { id },
        data,
        include: {
            role: true,
        },
    });
}

async softDeleteUser(id) {
return await prisma.user.update({
    where: { id },
    data: {
        isDeleted: true,
    },
});

}
}

module.exports = new AuthRepository();
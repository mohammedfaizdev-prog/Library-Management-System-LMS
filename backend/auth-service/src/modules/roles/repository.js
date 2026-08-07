const prisma = require("../../../../shared/config/prisma");

class RoleRepository {
    async findRoleByName(name) {
        return await prisma.role.findFirst({
            where: {
                name,
                isDeleted: false,
            },
        });
    }

    async findRoleById(id) {
        return await prisma.role.findUnique({
            where: { id },
        });
    }
}

module.exports = new RoleRepository();
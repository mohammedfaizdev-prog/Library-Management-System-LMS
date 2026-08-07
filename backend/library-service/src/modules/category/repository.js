const prisma = require("../../../../shared/config/prisma");

class CategoryRepository {

    async findCategoryByName(name) {
        return prisma.category.findFirst({
            where: {
                name,
                isDeleted: false,
            },
        });
    }

    async findCategoryById(id) {
        return prisma.category.findFirst({
            where: {
                id,
                isDeleted: false,
            },
        });
    }

    async createCategory(data) {
        return prisma.category.create({
            data,
        });
    }

    async getAllCategories() {
        return prisma.category.findMany({
            where: {
                isDeleted: false,
            },
            orderBy: {
                name: "asc",
            },
        });
    }

    async updateCategory(id, data) {
        return prisma.category.update({
            where: { id },
            data,
        });
    }

    async softDeleteCategory(id) {
        return prisma.category.update({
            where: { id },
            data: {
                isDeleted: true,
            },
        });
    }
}

module.exports = new CategoryRepository();
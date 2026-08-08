const prisma = require("../../../../shared/config/prisma");

class AuthorRepository {

    async findAuthor(firstName, lastName) {
    return prisma.author.findFirst({
        where: {
            firstName,
            lastName,
        },
    });
}

    async findAuthorById(id) {
        return prisma.author.findFirst({
            where: {
                id,
                isDeleted: false,
            },
        });
    }

    async createAuthor(data) {
        return prisma.author.create({
            data,
        });
    }

    async getAllAuthors() {
        return prisma.author.findMany({
            where: {
                isDeleted: false,
            },
            orderBy: {
                firstName: "asc",
            },
        });
    }

    async updateAuthor(id, data) {
        return prisma.author.update({
            where: { id },
            data,
        });
    }

    async softDeleteAuthor(id) {
        return prisma.author.update({
            where: { id },
            data: {
                isDeleted: true,
            },
        });
    }
}

module.exports = new AuthorRepository();
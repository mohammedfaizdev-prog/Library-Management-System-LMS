const prisma = require("../../../../shared/config/prisma");

class PublisherRepository {

    async findPublisherByName(name) {
        return prisma.publisher.findFirst({
            where: {
                name,
            },
        });
    }

    async findPublisherById(id) {
        return prisma.publisher.findFirst({
            where: {
                id,
                isDeleted: false,
            },
        });
    }

    async createPublisher(data) {
        return prisma.publisher.create({
            data,
        });
    }

    async getAllPublishers() {
        return prisma.publisher.findMany({
            where: {
                isDeleted: false,
            },
            orderBy: {
                name: "asc",
            },
        });
    }

    async updatePublisher(id, data) {
        return prisma.publisher.update({
            where: { id },
            data,
        });
    }

    async softDeletePublisher(id) {
        return prisma.publisher.update({
            where: { id },
            data: {
                isDeleted: true,
            },
        });
    }
}

module.exports = new PublisherRepository();
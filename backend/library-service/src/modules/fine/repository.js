const prisma = require("../../../../shared/config/prisma");

class FineRepository {

    async findBorrowingById(id) {
        return prisma.borrowing.findFirst({
            where: {
                id,
                isDeleted: false,
            },
            include: {
                member: true,
                book: true,
            },
        });
    }

    async findAllBorrowingsWithFine() {
        return prisma.borrowing.findMany({
            where: {
                isDeleted: false,
                fine: {
                    gt: 0,
                },
            },
            include: {
                member: true,
                book: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });
    }

    async updateFine(id, fine) {
        return prisma.borrowing.update({
            where: {
                id,
            },
            data: {
                fine,
            },
            include: {
                member: true,
                book: true,
            },
        });
    }

    async waiveFine(id) {
        return prisma.borrowing.update({
            where: {
                id,
            },
            data: {
                fine: 0,
            },
            include: {
                member: true,
                book: true,
            },
        });
    }
}

module.exports = new FineRepository();
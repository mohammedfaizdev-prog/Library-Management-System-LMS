const prisma = require("../../../../shared/config/prisma");

class BorrowingRepository {
    // ==========================
    // Member
    // ==========================
    async findMemberById(memberId) {
        return prisma.member.findFirst({
            where: {
                id: memberId,
                isDeleted: false,
            },
        });
    }

    // ==========================
    // Book
    // ==========================
    async findBookById(bookId) {
        return prisma.book.findFirst({
            where: {
                id: bookId,
                isDeleted: false,
            },
        });
    }

    async updateBookCopies(bookId, availableCopies) {
        return prisma.book.update({
            where: { id: bookId },
            data: {
                availableCopies,
            },
        });
    }

    // ==========================
    // Borrowing
    // ==========================
    async createBorrowing(data) {
        return prisma.borrowing.create({
            data,
            include: {
                member: true,
                book: true,
            },
        });
    }

    async findAllBorrowings() {
        return prisma.borrowing.findMany({
            where: {
                isDeleted: false,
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

    async updateBorrowing(id, data) {
        return prisma.borrowing.update({
            where: { id },
            data,
        });
    }

    async returnBook(id) {
        return prisma.borrowing.update({
            where: { id },
            data: {
                status: "RETURNED",
                returnDate: new Date(),
            },
            include: {
                member: true,
                book: true,
            },
        });
    }

    async deleteBorrowing(id) {
        return prisma.borrowing.update({
            where: { id },
            data: {
                isDeleted: true,
            },
        });
    }
}

module.exports = new BorrowingRepository();
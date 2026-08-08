const prisma = require("../../../../shared/config/prisma");

class ReservationRepository {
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

    // ==========================
    // Reservation
    // ==========================

    async findActiveReservation(memberId, bookId) {
        return prisma.reservation.findFirst({
            where: {
                memberId,
                bookId,
                isDeleted: false,
                status: "PENDING",
            },
        });
    }

    async createReservation(data) {
        return prisma.reservation.create({
            data,
            include: {
                member: true,
                book: true,
            },
        });
    }

    async findAllReservations() {
        return prisma.reservation.findMany({
            where: {
                isDeleted: false,
            },
            include: {
                member: true,
                book: true,
            },
            orderBy: {
                reservationDate: "desc",
            },
        });
    }

    async findReservationById(id) {
        return prisma.reservation.findFirst({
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

    async updateReservation(id, data) {
        return prisma.reservation.update({
            where: {
                id,
            },
            data,
            include: {
                member: true,
                book: true,
            },
        });
    }

    async cancelReservation(id) {
        return prisma.reservation.update({
            where: {
                id,
            },
            data: {
                status: "CANCELLED",
            },
            include: {
                member: true,
                book: true,
            },
        });
    }

    async deleteReservation(id) {
        return prisma.reservation.update({
            where: {
                id,
            },
            data: {
                isDeleted: true,
            },
        });
    }
}

module.exports = new ReservationRepository();
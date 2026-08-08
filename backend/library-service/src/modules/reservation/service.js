const repository = require("./repository");
const { RESERVATION_MESSAGES } = require("./constants");

class ReservationService {
    async createReservation(data) {
        const member = await repository.findMemberById(data.memberId);

        if (!member) {
            throw new Error(RESERVATION_MESSAGES.MEMBER_NOT_FOUND);
        }

        const book = await repository.findBookById(data.bookId);

        if (!book) {
            throw new Error(RESERVATION_MESSAGES.BOOK_NOT_FOUND);
        }

        // If copies are available, the member should borrow directly.
        if (book.availableCopies > 0) {
            throw new Error(RESERVATION_MESSAGES.BOOK_AVAILABLE);
        }

        const existingReservation =
            await repository.findActiveReservation(
                data.memberId,
                data.bookId
            );

        if (existingReservation) {
            throw new Error(RESERVATION_MESSAGES.ALREADY_RESERVED);
        }

        return repository.createReservation(data);
    }

    async getAllReservations() {
        return repository.findAllReservations();
    }

    async getReservationById(id) {
        const reservation =
            await repository.findReservationById(id);

        if (!reservation) {
            throw new Error(RESERVATION_MESSAGES.NOT_FOUND);
        }

        return reservation;
    }

    async updateReservation(id, data) {
        const reservation =
            await repository.findReservationById(id);

        if (!reservation) {
            throw new Error(RESERVATION_MESSAGES.NOT_FOUND);
        }

        if (reservation.status !== "PENDING") {
            throw new Error(
                RESERVATION_MESSAGES.INVALID_STATUS
            );
        }

        return repository.updateReservation(id, data);
    }

    async cancelReservation(id) {
        const reservation =
            await repository.findReservationById(id);

        if (!reservation) {
            throw new Error(RESERVATION_MESSAGES.NOT_FOUND);
        }

        if (reservation.status !== "PENDING") {
            throw new Error(
                RESERVATION_MESSAGES.INVALID_STATUS
            );
        }

        return repository.cancelReservation(id);
    }

    async deleteReservation(id) {
        const reservation =
            await repository.findReservationById(id);

        if (!reservation) {
            throw new Error(RESERVATION_MESSAGES.NOT_FOUND);
        }

        return repository.deleteReservation(id);
    }
}

module.exports = new ReservationService();
const repository = require("./repository");

const {
    FINE_MESSAGES,
    FINE_RATE_PER_DAY,
} = require("./constants");

class FineService {

    async getAllFines() {
        return repository.findAllBorrowingsWithFine();
    }

    async getFineByBorrowingId(id) {

        const borrowing = await repository.findBorrowingById(id);

        if (!borrowing) {
            throw new Error(FINE_MESSAGES.NOT_FOUND);
        }

        return borrowing;
    }

    async calculateFine(id) {

        const borrowing = await repository.findBorrowingById(id);

        if (!borrowing) {
            throw new Error(FINE_MESSAGES.NOT_FOUND);
        }

        const endDate = borrowing.returnDate
            ? new Date(borrowing.returnDate)
            : new Date();

        const dueDate = new Date(borrowing.dueDate);

        /*
         * Calculate difference in milliseconds.
         */
        const difference = endDate.getTime() - dueDate.getTime();

        /*
         * No overdue.
         */
        if (difference <= 0) {
            return repository.updateFine(id, 0);
        }

        /*
         * Convert milliseconds to days.
         */
        const daysOverdue = Math.ceil(
            difference / (1000 * 60 * 60 * 24)
        );

        const fine = daysOverdue * FINE_RATE_PER_DAY;

        return repository.updateFine(id, fine);
    }

    async waiveFine(id) {

        const borrowing = await repository.findBorrowingById(id);

        if (!borrowing) {
            throw new Error(FINE_MESSAGES.NOT_FOUND);
        }

        if (borrowing.fine === 0) {
            throw new Error(FINE_MESSAGES.ALREADY_WAIVED);
        }

        return repository.waiveFine(id);
    }
}

module.exports = new FineService();
const repository = require("./repository");
const { BORROWING_MESSAGES } = require("./constants");

class BorrowingService {
    async createBorrowing(data) {
        const member = await repository.findMemberById(data.memberId);

        if (!member) {
            throw new Error(BORROWING_MESSAGES.MEMBER_NOT_FOUND);
        }

        const book = await repository.findBookById(data.bookId);

        if (!book) {
            throw new Error(BORROWING_MESSAGES.BOOK_NOT_FOUND);
        }

        if (book.availableCopies <= 0) {
            throw new Error(BORROWING_MESSAGES.BOOK_UNAVAILABLE);
        }

        const borrowing = await repository.createBorrowing(data);

        await repository.updateBookCopies(
            book.id,
            book.availableCopies - 1
        );

        return borrowing;
    }

    async getAllBorrowings() {
        return repository.findAllBorrowings();
    }

    async getBorrowingById(id) {
        const borrowing = await repository.findBorrowingById(id);

        if (!borrowing) {
            throw new Error(BORROWING_MESSAGES.NOT_FOUND);
        }

        return borrowing;
    }

    async updateBorrowing(id, data) {
        const borrowing = await repository.findBorrowingById(id);

        if (!borrowing) {
            throw new Error(BORROWING_MESSAGES.NOT_FOUND);
        }

        return repository.updateBorrowing(id, data);
    }

    async returnBook(id) {
        const borrowing = await repository.findBorrowingById(id);

        if (!borrowing) {
            throw new Error(BORROWING_MESSAGES.NOT_FOUND);
        }

        if (borrowing.status === "RETURNED") {
            throw new Error(BORROWING_MESSAGES.ALREADY_RETURNED);
        }

        const book = await repository.findBookById(borrowing.bookId);

        await repository.updateBookCopies(
            book.id,
            book.availableCopies + 1
        );

        return repository.returnBook(id);
    }

    async deleteBorrowing(id) {
        const borrowing = await repository.findBorrowingById(id);

        if (!borrowing) {
            throw new Error(BORROWING_MESSAGES.NOT_FOUND);
        }

        return repository.deleteBorrowing(id);
    }
}

module.exports = new BorrowingService();
const repository = require("./repository");
const messages = require("./constants");

class BookService {

    async createBook(data) {

        // Check duplicate ISBN
        const existingBook = await repository.findBookByISBN(data.isbn);

        if (existingBook) {
            throw new Error(messages.BOOK_ALREADY_EXISTS);
        }

        // Check Category
        const category = await repository.findCategory(data.categoryId);

        if (!category) {
            throw new Error(messages.CATEGORY_NOT_FOUND);
        }

        // Check Publisher
        const publisher = await repository.findPublisher(data.publisherId);

        if (!publisher) {
            throw new Error(messages.PUBLISHER_NOT_FOUND);
        }

        // Check Authors
        const authors = await repository.findAuthors(data.authorIds);

        if (authors.length !== data.authorIds.length) {
            throw new Error(messages.AUTHOR_NOT_FOUND);
        }

        // Validate inventory
        if (data.availableCopies > data.totalCopies) {
            throw new Error(
                "Available copies cannot exceed total copies."
            );
        }

        return repository.createBook(data);
    }

    async getAllBooks() {
        return repository.getAllBooks();
    }

    async getBookById(id) {

        const book = await repository.findBookById(id);

        if (!book) {
            throw new Error(messages.BOOK_NOT_FOUND);
        }

        return book;
    }

    async updateBook(id, data) {

        await this.getBookById(id);

        if (data.categoryId) {

            const category =
                await repository.findCategory(data.categoryId);

            if (!category) {
                throw new Error(messages.CATEGORY_NOT_FOUND);
            }
        }

        if (data.publisherId) {

            const publisher =
                await repository.findPublisher(data.publisherId);

            if (!publisher) {
                throw new Error(messages.PUBLISHER_NOT_FOUND);
            }
        }

        if (data.authorIds) {

            const authors =
                await repository.findAuthors(data.authorIds);

            if (authors.length !== data.authorIds.length) {
                throw new Error(messages.AUTHOR_NOT_FOUND);
            }
        }

        if (
            data.totalCopies !== undefined &&
            data.availableCopies !== undefined &&
            data.availableCopies > data.totalCopies
        ) {
            throw new Error(
                "Available copies cannot exceed total copies."
            );
        }

        return repository.updateBook(id, data);
    }

    async deleteBook(id) {

        await this.getBookById(id);

        return repository.softDeleteBook(id);
    }
}

module.exports = new BookService();
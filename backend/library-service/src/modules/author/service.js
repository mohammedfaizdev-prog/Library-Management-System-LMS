const repository = require("./repository");
const messages = require("./constants");

class AuthorService {

    async createAuthor(data) {

        const existing = await repository.findAuthor(
            data.firstName,
            data.lastName
        );

        if (existing) {
            throw new Error(messages.AUTHOR_ALREADY_EXISTS);
        }

        return repository.createAuthor(data);
    }

    async getAllAuthors() {
        return repository.getAllAuthors();
    }

    async getAuthorById(id) {

        const author = await repository.findAuthorById(id);

        if (!author) {
            throw new Error(messages.AUTHOR_NOT_FOUND);
        }

        return author;
    }

    async updateAuthor(id, data) {

        await this.getAuthorById(id);

        return repository.updateAuthor(id, data);
    }

    async deleteAuthor(id) {

        await this.getAuthorById(id);

        return repository.softDeleteAuthor(id);
    }
}

module.exports = new AuthorService();
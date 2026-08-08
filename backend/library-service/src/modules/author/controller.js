const service = require("./service");
const messages = require("./constants");

class AuthorController {

    async create(req, res, next) {
        try {
            const author = await service.createAuthor(req.body);

            return res.status(201).json({
                success: true,
                message: messages.AUTHOR_CREATED,
                data: author,
            });
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const authors = await service.getAllAuthors();

            return res.json({
                success: true,
                data: authors,
            });
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const author = await service.getAuthorById(req.params.id);

            return res.json({
                success: true,
                data: author,
            });
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const author = await service.updateAuthor(
                req.params.id,
                req.body
            );

            return res.json({
                success: true,
                message: messages.AUTHOR_UPDATED,
                data: author,
            });
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            await service.deleteAuthor(req.params.id);

            return res.json({
                success: true,
                message: messages.AUTHOR_DELETED,
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new AuthorController();
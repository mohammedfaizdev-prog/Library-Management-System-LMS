const service = require("./service");

class BookController {

    async create(req, res, next) {
        try {
            const book = await service.createBook(req.body);

            return res.status(201).json({
                success: true,
                message: "Book created successfully.",
                data: book,
            });

        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {

            const books = await service.getAllBooks();

            return res.json({
                success: true,
                data: books,
            });

        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {

            const book =
                await service.getBookById(req.params.id);

            return res.json({
                success: true,
                data: book,
            });

        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {

            const book =
                await service.updateBook(
                    req.params.id,
                    req.body
                );

            return res.json({
                success: true,
                message: "Book updated successfully.",
                data: book,
            });

        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {

            await service.deleteBook(req.params.id);

            return res.json({
                success: true,
                message: "Book deleted successfully.",
            });

        } catch (error) {
            next(error);
        }
    }

}

module.exports = new BookController();
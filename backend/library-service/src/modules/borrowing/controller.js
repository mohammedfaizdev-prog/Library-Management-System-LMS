const service = require("./service");
const { BORROWING_MESSAGES } = require("./constants");

class BorrowingController {
    async createBorrowing(req, res, next) {
        try {
            const borrowing = await service.createBorrowing(req.validatedBody);

            return res.status(201).json({
                success: true,
                message: BORROWING_MESSAGES.CREATED,
                data: borrowing,
            });
        } catch (error) {
            next(error);
        }
    }

    async getAllBorrowings(req, res, next) {
        try {
            const borrowings = await service.getAllBorrowings();

            return res.status(200).json({
                success: true,
                data: borrowings,
            });
        } catch (error) {
            next(error);
        }
    }

    async getBorrowingById(req, res, next) {
        try {
            const borrowing = await service.getBorrowingById(req.params.id);

            return res.status(200).json({
                success: true,
                data: borrowing,
            });
        } catch (error) {
            next(error);
        }
    }

    async updateBorrowing(req, res, next) {
        try {
            const borrowing = await service.updateBorrowing(
                req.params.id,
                req.validatedBody
            );

            return res.status(200).json({
                success: true,
                message: BORROWING_MESSAGES.UPDATED,
                data: borrowing,
            });
        } catch (error) {
            next(error);
        }
    }

    async returnBook(req, res, next) {
        try {
            const borrowing = await service.returnBook(req.params.id);

            return res.status(200).json({
                success: true,
                message: BORROWING_MESSAGES.RETURNED,
                data: borrowing,
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteBorrowing(req, res, next) {
        try {
            await service.deleteBorrowing(req.params.id);

            return res.status(200).json({
                success: true,
                message: BORROWING_MESSAGES.DELETED,
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new BorrowingController();
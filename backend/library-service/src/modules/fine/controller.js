const service = require("./service");
const { FINE_MESSAGES } = require("./constants");

class FineController {

    async getAllFines(req, res) {

        try {

            const fines = await service.getAllFines();

            return res.status(200).json({
                success: true,
                data: fines,
            });

        } catch (error) {

            console.error(error);

            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }
    }

    async getFineByBorrowingId(req, res) {

        try {

            const borrowing = await service.getFineByBorrowingId(
                req.params.id
            );

            return res.status(200).json({
                success: true,
                data: borrowing,
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }
    }

    async calculateFine(req, res) {

        try {

            const borrowing = await service.calculateFine(
                req.params.id
            );

            return res.status(200).json({
                success: true,
                message: FINE_MESSAGES.CALCULATED,
                data: borrowing,
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }
    }

    async waiveFine(req, res) {

        try {

            const borrowing = await service.waiveFine(
                req.params.id
            );

            return res.status(200).json({
                success: true,
                message: FINE_MESSAGES.WAIVED,
                data: borrowing,
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }
    }
}

module.exports = new FineController();
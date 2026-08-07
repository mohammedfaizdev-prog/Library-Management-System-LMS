const service = require("./service");
const messages = require("./constants");

class PublisherController {

    async create(req, res, next) {
        try {

            const publisher =
                await service.createPublisher(req.body);

            res.status(201).json({
                success: true,
                message: messages.PUBLISHER_CREATED,
                data: publisher,
            });

        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {

            const publishers =
                await service.getAllPublishers();

            res.json({
                success: true,
                data: publishers,
            });

        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {

            const publisher =
                await service.getPublisherById(req.params.id);

            res.json({
                success: true,
                data: publisher,
            });

        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {

            const publisher =
                await service.updatePublisher(
                    req.params.id,
                    req.body
                );

            res.json({
                success: true,
                message: messages.PUBLISHER_UPDATED,
                data: publisher,
            });

        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {

            await service.deletePublisher(req.params.id);

            res.json({
                success: true,
                message: messages.PUBLISHER_DELETED,
            });

        } catch (error) {
            next(error);
        }
    }
}

module.exports = new PublisherController();
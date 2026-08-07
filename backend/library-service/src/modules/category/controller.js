const categoryService = require("./service");
const messages = require("./constants");

class CategoryController {

    async create(req, res, next) {
        try {
            const category = await categoryService.createCategory(req.validatedBody);

            return res.status(201).json({
                success: true,
                message: messages.CATEGORY_CREATED,
                data: category,
            });
        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {
            const categories = await categoryService.getAllCategories();

            return res.status(200).json({
                success: true,
                data: categories,
            });
        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const category = await categoryService.getCategoryById(req.params.id);

            return res.status(200).json({
                success: true,
                data: category,
            });
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const category = await categoryService.updateCategory(
                req.params.id,
                req.validatedBody
            );

            return res.status(200).json({
                success: true,
                message: messages.CATEGORY_UPDATED,
                data: category,
            });
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            await categoryService.deleteCategory(req.params.id);

            return res.status(200).json({
                success: true,
                message: messages.CATEGORY_DELETED,
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new CategoryController();
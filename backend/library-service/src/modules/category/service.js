const repository = require("./repository");
const messages = require("./constants");

class CategoryService {

    async createCategory(data) {

        const existing =
            await repository.findCategoryByName(data.name);

        if (existing) {
            throw new Error(messages.CATEGORY_ALREADY_EXISTS);
        }

        return await repository.createCategory(data);
    }

    async getAllCategories() {
        return await repository.getAllCategories();
    }

    async getCategoryById(id) {

        const category =
            await repository.findCategoryById(id);

        if (!category) {
            throw new Error(messages.CATEGORY_NOT_FOUND);
        }

        return category;
    }

    async updateCategory(id, data) {

        await this.getCategoryById(id);

        return await repository.updateCategory(id, data);
    }

    async deleteCategory(id) {

        await this.getCategoryById(id);

        return await repository.softDeleteCategory(id);
    }
}

module.exports = new CategoryService();
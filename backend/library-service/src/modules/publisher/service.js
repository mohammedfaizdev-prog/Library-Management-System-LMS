const repository = require("./repository");
const messages = require("./constants");

class PublisherService {

    async createPublisher(data) {

        const existing =
            await repository.findPublisherByName(data.name);

        if (existing) {
            throw new Error(messages.PUBLISHER_ALREADY_EXISTS);
        }

        return await repository.createPublisher(data);
    }

    async getAllPublishers() {
        return await repository.getAllPublishers();
    }

    async getPublisherById(id) {

        const publisher =
            await repository.findPublisherById(id);

        if (!publisher) {
            throw new Error(messages.PUBLISHER_NOT_FOUND);
        }

        return publisher;
    }

    async updatePublisher(id, data) {

        await this.getPublisherById(id);

        return await repository.updatePublisher(id, data);
    }

    async deletePublisher(id) {

        await this.getPublisherById(id);

        return await repository.softDeletePublisher(id);
    }
}

module.exports = new PublisherService();
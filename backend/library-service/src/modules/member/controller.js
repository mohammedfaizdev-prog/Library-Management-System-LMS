const service = require("./service");
const messages = require("./constants");

class MemberController {

    async create(req, res, next) {
        try {

            const member =
                await service.createMember(req.validatedBody);

            return res.status(201).json({
                success: true,
                message: messages.MEMBER_CREATED,
                data: member,
            });

        } catch (error) {
            next(error);
        }
    }

    async getAll(req, res, next) {
        try {

            const members =
                await service.getAllMembers();

            return res.json({
                success: true,
                data: members,
            });

        } catch (error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {

            const member =
                await service.getMemberById(req.params.id);

            return res.json({
                success: true,
                data: member,
            });

        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {

            const member =
                await service.updateMember(
                    req.params.id,
                    req.validatedBody
                );

            return res.json({
                success: true,
                message: messages.MEMBER_UPDATED,
                data: member,
            });

        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {

            await service.deleteMember(req.params.id);

            return res.json({
                success: true,
                message: messages.MEMBER_DELETED,
            });

        } catch (error) {
            next(error);
        }
    }

}

module.exports = new MemberController();
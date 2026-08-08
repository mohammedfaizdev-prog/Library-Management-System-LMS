const repository = require("./repository");
const messages = require("./constants");

class MemberService {

    async createMember(data) {

        const existingEmail =
            await repository.findMemberByEmail(data.email);

        if (existingEmail) {
            throw new Error(messages.EMAIL_ALREADY_EXISTS);
        }

        const existingMembership =
            await repository.findMemberByMembershipNumber(
                data.membershipNumber
            );

        if (existingMembership) {
            throw new Error(messages.MEMBERSHIP_NUMBER_ALREADY_EXISTS);
        }

        return await repository.createMember(data);
    }

    async getAllMembers() {
        return await repository.getAllMembers();
    }

    async getMemberById(id) {

        const member =
            await repository.findMemberById(id);

        if (!member) {
            throw new Error(messages.MEMBER_NOT_FOUND);
        }

        return member;
    }

    async updateMember(id, data) {

        await this.getMemberById(id);

        if (data.email) {

            const existing =
                await repository.findMemberByEmail(data.email);

            if (existing && existing.id !== id) {
                throw new Error(messages.EMAIL_ALREADY_EXISTS);
            }
        }

        if (data.membershipNumber) {

            const existing =
                await repository.findMemberByMembershipNumber(
                    data.membershipNumber
                );

            if (existing && existing.id !== id) {
                throw new Error(messages.MEMBERSHIP_NUMBER_ALREADY_EXISTS);
            }
        }

        return await repository.updateMember(id, data);
    }

    async deleteMember(id) {

        await this.getMemberById(id);

        return await repository.softDeleteMember(id);
    }

}

module.exports = new MemberService();
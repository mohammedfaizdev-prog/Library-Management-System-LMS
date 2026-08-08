const prisma = require("../../../../shared/config/prisma");

class MemberRepository {

    async findMemberByEmail(email) {
        return prisma.member.findFirst({
            where: {
                email,
            },
        });
    }

    async findMemberByMembershipNumber(membershipNumber) {
        return prisma.member.findFirst({
            where: {
                membershipNumber,
            },
        });
    }

    async findMemberById(id) {
        return prisma.member.findFirst({
            where: {
                id,
                isDeleted: false,
            },
        });
    }

    async createMember(data) {
        return prisma.member.create({
            data,
        });
    }

    async getAllMembers() {
        return prisma.member.findMany({
            where: {
                isDeleted: false,
            },
            orderBy: {
                firstName: "asc",
            },
        });
    }

    async updateMember(id, data) {
        return prisma.member.update({
            where: {
                id,
            },
            data,
        });
    }

    async softDeleteMember(id) {
        return prisma.member.update({
            where: {
                id,
            },
            data: {
                isDeleted: true,
            },
        });
    }
}

module.exports = new MemberRepository();
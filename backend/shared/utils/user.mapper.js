function toUserResponse(user) {
    return {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        status: user.status,
        emailVerified: user.emailVerified,
        lastLogin: user.lastLogin,
        role: user.role
            ? {
                  id: user.role.id,
                  name: user.role.name,
              }
            : null,
    };
}

module.exports = {
    toUserResponse,
};
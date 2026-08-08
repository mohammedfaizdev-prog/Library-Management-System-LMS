const RESERVATION_MESSAGES = {
    CREATED: "Book reserved successfully.",
    UPDATED: "Reservation updated successfully.",
    CANCELLED: "Reservation cancelled successfully.",
    DELETED: "Reservation deleted successfully.",

    NOT_FOUND: "Reservation not found.",

    MEMBER_NOT_FOUND: "Member not found.",
    BOOK_NOT_FOUND: "Book not found.",

    ALREADY_RESERVED: "Member has already reserved this book.",
    BOOK_AVAILABLE: "Book is currently available. You can borrow it instead.",
    INVALID_STATUS: "Reservation cannot be modified in its current status.",
};

module.exports = {
    RESERVATION_MESSAGES,
};
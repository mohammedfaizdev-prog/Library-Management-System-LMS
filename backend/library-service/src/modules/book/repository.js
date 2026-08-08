const prisma = require("../../../../shared/config/prisma");

class BookRepository {

    async findBookByISBN(isbn) {
        return prisma.book.findFirst({
            where: {
                isbn,
            },
        });
    }

    async findBookById(id) {
        return prisma.book.findFirst({
            where: {
                id,
                isDeleted: false,
            },
            include: {
                category: true,
                publisher: true,
                authors: {
                    include: {
                        author: true,
                    },
                },
            },
        });
    }

    async getAllBooks() {
        return prisma.book.findMany({
            where: {
                isDeleted: false,
            },
            include: {
                category: true,
                publisher: true,
                authors: {
                    include: {
                        author: true,
                    },
                },
            },
            orderBy: {
                title: "asc",
            },
        });
    }

    async findCategory(id) {
        return prisma.category.findFirst({
            where: {
                id,
                isDeleted: false,
            },
        });
    }

    async findPublisher(id) {
        return prisma.publisher.findFirst({
            where: {
                id,
                isDeleted: false,
            },
        });
    }

    async findAuthors(authorIds) {
        return prisma.author.findMany({
            where: {
                id: {
                    in: authorIds,
                },
                isDeleted: false,
            },
        });
    }

    async createBook(data) {
        return prisma.$transaction(async (tx) => {

            const book = await tx.book.create({
                data: {
                    isbn: data.isbn,
                    title: data.title,
                    description: data.description,
                    language: data.language,
                    edition: data.edition,
                    publicationYear: data.publicationYear,
                    pages: data.pages,
                    price: data.price,
                    shelfLocation: data.shelfLocation,
                    coverImage: data.coverImage,
                    totalCopies: data.totalCopies,
                    availableCopies: data.availableCopies,
                    categoryId: data.categoryId,
                    publisherId: data.publisherId,
                },
            });

            await tx.bookAuthor.createMany({
                data: data.authorIds.map((authorId) => ({
                    bookId: book.id,
                    authorId,
                })),
            });

            return book;
        });
    }

    async updateBook(id, data) {

    return prisma.$transaction(async (tx) => {

        const { authorIds, ...bookData } = data;

        const book = await tx.book.update({
            where: { id },
            data: bookData,
        });

        if (authorIds) {

            await tx.bookAuthor.deleteMany({
                where: {
                    bookId: id,
                },
            });

            await tx.bookAuthor.createMany({
                data: authorIds.map((authorId) => ({
                    bookId: id,
                    authorId,
                })),
            });
        }

        return book;
    });

}

    async softDeleteBook(id) {
        return prisma.book.update({
            where: { id },
            data: {
                isDeleted: true,
            },
        });
    }
}

module.exports = new BookRepository();

// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImIxMTYyYTQyLTMwZDAtNGQ3Zi1iOWRhLTdlOWVlZWRiNGIyOCIsImVtYWlsIjoiZmFpekBleGFtcGxlLmNvbSIsInJvbGUiOiJBRE1JTiIsImlhdCI6MTc4NjE3ODk5NSwiZXhwIjoxNzg2MjY1Mzk1fQ.C1GaQGHQB2t5lrWGfJ40SBq9_eA1imMwd4Tp5deBWMg
const express = require("express");

const categoryRoutes = require("../modules/category");
const publisherRoutes = require("../modules/publisher");
const authorRoutes = require("../modules/author");
const bookRoutes = require("../modules/book");
const memberRoutes = require("../modules/member");
const borrowingRoutes = require("../modules/borrowing");

const router = express.Router();

router.use("/categories", categoryRoutes);
router.use("/publishers", publisherRoutes);
router.use("/authors", authorRoutes);
router.use("/books", bookRoutes);
router.use("/members", memberRoutes);
router.use("/borrowings", borrowingRoutes);

module.exports = router;
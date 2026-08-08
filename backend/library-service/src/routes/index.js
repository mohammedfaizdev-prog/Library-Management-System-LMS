const express = require("express");

const categoryRoutes = require("../modules/category");
const publisherRoutes = require("../modules/publisher");
const authorRoutes = require("../modules/author");

const router = express.Router();

router.use("/categories", categoryRoutes);
router.use("/publishers", publisherRoutes);
router.use("/authors", authorRoutes);

module.exports = router;
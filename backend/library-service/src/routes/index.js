const express = require("express");

const categoryRoutes = require("../modules/category/routes");
const publisherRoutes = require("../modules/publisher");

const router = express.Router();

router.use("/categories", categoryRoutes);
router.use("/publishers", publisherRoutes);

module.exports = router;
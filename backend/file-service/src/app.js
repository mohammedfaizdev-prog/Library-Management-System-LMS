const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        service: process.env.SERVICE_NAME,
        status: "Running",
        timestamp: new Date().toISOString(),
    });
});

module.exports = app;
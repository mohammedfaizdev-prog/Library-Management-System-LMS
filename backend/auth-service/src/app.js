const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const routes = require("./routes");

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        service: process.env.SERVICE_NAME,
        status: "Running",
    });
});

app.use("/api/v1", routes);

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err);

    return res.status(500).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
});

module.exports = app;
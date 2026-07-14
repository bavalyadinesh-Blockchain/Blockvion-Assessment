const express = require("express");
const cors = require("cors");
const tokenRoutes = require("./routes/tokenRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/token", tokenRoutes);

app.use(errorHandler);

module.exports = app;
const express = require("express");
const menuRouter = require("./Routes/route.js");
const app = express();

app.use(express.json());
app.use("/menu", menuRouter);

module.exports = app;

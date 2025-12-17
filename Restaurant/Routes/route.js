const express = require("express");

const menuController = require("../Controller/controller.js");

const menuRouter = express.Router();

menuRouter.route("/").get(menuController.getAllMenus).post(menuController.createMenu);

menuRouter.route("/:id").get(menuController.getMenu);

module.exports = menuRouter;
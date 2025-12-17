const Menu = require("../Model/model.js");

exports.createMenu = async(req, res) => {
    try
    {
        const { title, itemCards } = req.body;

        const menu = await Menu.findOneAndUpdate(
            { title },
            { $push: { itemCards: { $each: itemCards } } },
            { new: true, upsert: true }
        );
        res.status(201).json({
            status : "Success",
            data : menu
        })
    }
    catch(err)
    {
        res.status(400).json({
            status: "Failed to write",
            message : err.message
        })
    }
}

exports.getAllMenus = async(req, res) => {
    try
    {
        const menus = await Menu.find();
        res.status(200).json({
            status : "Success",
            data : menus
        })
    }
    catch(err)
    {
        res.status(404).json({
            status : "Failed",
            message : err.message
        })
    }
}

exports.getMenu = async(req, res) => {
    try
    {
        const menu = await Menu.findById(req.params.id);
        if(!menu)
        {
            res.status(404).json({
                status: "Failed",
                message: "Cannot find menu"
            })
        }
        res.status(200).json({
            status: "Success",
            data: menu
        })
    }
    catch(err)
    {
        res.status(404).json({
            status : "Failed",
            message : err.message
        })
    }
}
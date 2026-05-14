const express = require("express");

const router = express.Router();

const Asset = require("../models/asset");

const auth = require("../middleware/auth");

router.post("/", auth(["Logistics", "Admin"]), async (req, res)=> {

    try {

        const {
            assetName,
            base,
            quantity,
            assignedTo,
            purpose,
        } = req.body;

        // find asset

        const asset = await Asset.findOne({
            assetName: new RegExp(`^${assetName}$`, "i"),
            base: new RegExp(`^${base}$`, "i"),
        });

        // asset not found

        if (!asset) {

            return res.status(404).json({
                message: "Asset not found",
            });
        }

        // quantity validation

        if (asset.quantity < quantity) {

            return res.status(400).json({
                message: "Not enough quantity",
            });
        }

        // reduce quantity

        asset.quantity -= quantity;

        // assignment info

        asset.assignedTo = assignedTo;

        await asset.save();

        res.json({
            message: "Asset assigned successfully",
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message,
        });
    }
});

module.exports = router;
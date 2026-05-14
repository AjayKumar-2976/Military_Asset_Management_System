const express = require("express");

const router = express.Router();

const Asset = require("../models/asset");
const auth = require("../middleware/auth");


router.post("/", auth(["Commander", "Admin"]), async (req, res)=>{

    try {

        const {
            assetName,
            fromBase,
            toBase,
            quantity,
        } = req.body;

        // find source asset

        const sourceAsset = await Asset.findOne({
            assetName: new RegExp(`^${assetName}$`, "i"),
            base: new RegExp(`^${fromBase}$`, "i"),
        });

        // asset not found

        if (!sourceAsset) {

            return res.status(404).json({
                message: "Asset not found in source base",
            });
        }

        // insufficient quantity

        if (sourceAsset.quantity < quantity) {

            return res.status(400).json({
                message: "Insufficient quantity",
            });
        }

        // reduce quantity from source base

        sourceAsset.quantity -= quantity;

        await sourceAsset.save();

        // check destination base asset

        let destinationAsset = await Asset.findOne({
            assetName: new RegExp(`^${assetName}$`, "i"),
            base: new RegExp(`^${toBase}$`, "i"),
        });

        // if asset already exists in destination

        if (destinationAsset) {

            destinationAsset.quantity += Number(quantity);

            await destinationAsset.save();

        } else {

            // create new asset entry

            destinationAsset = await Asset.create({
                assetName,
                assetType: sourceAsset.assetType,
                quantity,
                base: toBase,
            });
        }

        res.json({
            message: "Transfer successful",
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message,
        });
    }
});

module.exports = router;
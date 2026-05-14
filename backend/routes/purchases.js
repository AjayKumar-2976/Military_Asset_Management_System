
const express = require("express");
const router = express.Router();

const Asset = require("../models/asset");
const auth = require("../middleware/auth");

router.post("/", auth(["Admin"]), async (req, res) => {

    try {

        const asset = await Asset.create(req.body);

        res.status(201).json(asset);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});

router.get("/", async (req, res) => {

    try {

        const assets = await Asset.find();

        res.json(assets);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});

module.exports = router;
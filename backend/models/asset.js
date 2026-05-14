const mongoose = require("mongoose");

const assetSchema = new mongoose.Schema({
    assetName: {
        type: String,
        required: true,
    },

    assetType: {
        type: String,
        required: true,
    },

    quantity: {
        type: Number,
        required: true,
    },

    base: {
        type: String,
        required: true,
    },

    assignedTo: {
        type: String,
        default: "",
    }
},
{
    timestamps: true,
});

module.exports = mongoose.model("Asset", assetSchema);
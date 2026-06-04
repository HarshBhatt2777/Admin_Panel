const mongoose = require("mongoose");

const orderSchema =
    new mongoose.Schema(
        {
            customerName: {
                type: String,
                required: true,
            },

            product: {
                type: String,
                required: true,
            },

            image: {
                type: String,
                default:
                    "https://via.placeholder.com/80",
            },

            amount: {
                type: Number,
                required: true,
            },

            status: {
                type: String,
                default: "Pending",
            },
        },
        {
            timestamps: true,
        }
    );

module.exports = mongoose.model(
    "Order",
    orderSchema
);
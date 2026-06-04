const Product = require("../models/Product");

// GET PRODUCTS
exports.getProducts = async (
    req,
    res
) => {
    try {
        const products =
            await Product.find();

        res.json(products);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// CREATE PRODUCT
exports.createProduct =
    async (req, res) => {
        try {
            const product =
                await Product.create(
                    req.body
                );

            res.status(201).json(
                product
            );
        } catch (error) {
            res.status(500).json({
                message: error.message,
            });
        }
    };

// UPDATE PRODUCT
exports.updateProduct =
    async (req, res) => {
        try {
            const product =
                await Product.findById(
                    req.params.id
                );

            if (!product) {
                return res.status(404).json({
                    message:
                        "Product not found",
                });
            }

            product.name =
                req.body.name ||
                product.name;

            product.category =
                req.body.category ||
                product.category;

            product.price =
                req.body.price ||
                product.price;

            product.stock =
                req.body.stock ||
                product.stock;

            const updatedProduct =
                await product.save();

            res.json(updatedProduct);
        } catch (error) {
            res.status(500).json({
                message: error.message,
            });
        }
    };

// DELETE PRODUCT
exports.deleteProduct =
    async (req, res) => {
        try {
            const product =
                await Product.findById(
                    req.params.id
                );

            if (!product) {
                return res.status(404).json({
                    message:
                        "Product not found",
                });
            }

            await product.deleteOne();

            res.json({
                message:
                    "Product deleted",
            });
        } catch (error) {
            res.status(500).json({
                message: error.message,
            });
        }
    };
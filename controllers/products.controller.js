const productService = require("../services/products.service");

// Create Product
const createProduct = async (req, res, next) => {
    try {
        const product = await productService.createProduct(req.body);

        res.status(201).json({
            message: "Product Added",
            data: product
        });
    } catch (err) {
        next(err);
    }
};

// Get All Products
const getallProducts = async (req, res, next) => {
    try {
        const products = await productService.getallProducts(req.query);

        res.status(200).json({
            message: "Products fetched successfully",
            data: products
        });
    } catch (err) {
        next(err);
    }
};

// Get Product By ID
const getProductById = async (req, res, next) => {
    try {
        const product = await productService.getProductById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        res.status(200).json({
            data: product
        });
    } catch (err) {
        next(err);
    }
};

// Update Product
const updateProduct = async (req, res, next) => {
    try {
        const product = await productService.updateProduct(
            req.params.id,
            req.body
        );

        if (!product) {
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        res.status(200).json({
            message: "Product Updated",
            data: product
        });
    } catch (err) {
        next(err);
    }
};

// Delete Product
const deleteProduct = async (req, res, next) => {
    try {
        const product = await productService.deleteProduct(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        res.status(200).json({
            message: "Product Deleted"
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    createProduct,
    getallProducts,
    getProductById,
    updateProduct,
    deleteProduct
};
const Product = require("../models/products.model");

// Create Product
const createProduct = async (data) => {
    return await Product.create(data);
};

// Get All Products with Filters
const getallProducts = async (filters) => {
    const query = {};

    if (filters.category) {
        query.category = filters.category;
    }

    if (filters.maxPrice !== undefined) {
        const maxPrice = Number(filters.maxPrice);

        if (!Number.isFinite(maxPrice) || maxPrice < 0) {
            const error = new Error("Invalid maxPrice value");
            error.statusCode = 400;
            throw error;
        }

        query.price = { $lte: maxPrice };
    }

    return await Product.find(query);
};

// Get Product By ID
const getProductById = async (id) => {
    return await Product.findById(id);
};

// Update Product
const updateProduct = async (id, data) => {
    return await Product.findByIdAndUpdate(
        id,
        data,
        {
            new: true,
            runValidators: true
        }
    );
};

// Delete Product
const deleteProduct = async (id) => {
    return await Product.findByIdAndDelete(id);
};

module.exports = {
    createProduct,
    getallProducts,
    getProductById,
    updateProduct,
    deleteProduct
};
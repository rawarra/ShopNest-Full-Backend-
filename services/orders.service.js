const Order = require("../models/order.model");
const Product = require("../models/products.model");

// Create Order
const createOrder = async (userId, items) => {

    if (!Array.isArray(items) || items.length === 0) {
        const error = new Error("Please add at least one product");
        error.statusCode = 400;
        throw error;
    }

    const orderItems = [];
    let totalAmount = 0;

    for (const item of items) {

        if (!item.productId || !Number.isInteger(item.quantity) || item.quantity < 1) {
            const error = new Error("Invalid product ID or quantity");
            error.statusCode = 400;
            throw error;
        }

        const product = await Product.findById(item.productId);

        if (!product) {
            const error = new Error("Product not found");
            error.statusCode = 404;
            throw error;
        }

        if (product.stock < item.quantity) {
            const error = new Error(`Insufficient stock for ${product.name}`);
            error.statusCode = 400;
            throw error;
        }

        orderItems.push({
            name: product.name,
            quantity: item.quantity,
            price: product.price
        });

        totalAmount += product.price * item.quantity;
    }

    // Reduce product stock
    for (const item of items) {
        const result = await Product.updateOne(
            {
                _id: item.productId,
                stock: { $gte: item.quantity }
            },
            {
                $inc: { stock: -item.quantity }
            }
        );

        if (result.modifiedCount !== 1) {
            const error = new Error("Product stock changed. Please try again");
            error.statusCode = 409;
            throw error;
        }
    }

    const order = await Order.create({
        userId,
        items: orderItems,
        totalAmount
    });

    return order;
};

// Get My Orders
const getMyOrders = async (userId) => {
    return await Order.find({ userId })
        .populate("userId", "username email");
};

// Update Order Status
const updateOrderStatus = async (id, status) => {

    const allowedStatus = ["pending", "shipped", "delivered"];

    if (!allowedStatus.includes(status)) {
        const error = new Error("Invalid order status");
        error.statusCode = 400;
        throw error;
    }

    return await Order.findByIdAndUpdate(
        id,
        { status },
        {
            new: true,
            runValidators: true
        }
    ).populate("userId", "username email");
};

module.exports = {
    createOrder,
    getMyOrders,
    updateOrderStatus
};
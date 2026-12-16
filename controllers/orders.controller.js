const orderService = require("../services/orders.service");

// Create Order
const createOrder = async (req, res, next) => {
    try {
        const order = await orderService.createOrder(
            req.user._id,
            req.body.items
        );

        res.status(201).json({
            message: "Order Created Successfully",
            data: order
        });
    } catch (err) {
        next(err);
    }
};

// Get My Orders
const getMyOrders = async (req, res, next) => {
    try {
        const orders = await orderService.getMyOrders(req.user._id);

        res.status(200).json({
            message: "Orders fetched successfully",
            data: orders
        });
    } catch (err) {
        next(err);
    }
};

// Update Order Status
const updateOrderStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({
                message: "Order status is required"
            });
        }

        const order = await orderService.updateOrderStatus(
            req.params.id,
            status
        );

        if (!order) {
            return res.status(404).json({
                message: "Order Not Found"
            });
        }

        res.status(200).json({
            message: "Order Status Updated",
            data: order
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    createOrder,
    getMyOrders,
    updateOrderStatus
};
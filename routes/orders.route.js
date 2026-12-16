const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orders.controller");
const authMiddleware = require("../middleware/auth.middleware");

// Logged-in users
router.post("/", authMiddleware(), orderController.createOrder);
router.get("/my", authMiddleware(), orderController.getMyOrders);

// Admin only
router.put(
    "/:id/status",
    authMiddleware("admin"),
    orderController.updateOrderStatus
);

module.exports = router;
const express = require("express");
const router = express.Router();

const productController = require("../controllers/products.controller");
const authMiddleware = require("../middleware/auth.middleware");

// Public routes
router.get("/", productController.getallProducts);
router.get("/:id", productController.getProductById);

// Admin-only routes
router.post("/", authMiddleware("admin"), productController.createProduct);
router.put("/:id", authMiddleware("admin"), productController.updateProduct);
router.delete("/:id", authMiddleware("admin"), productController.deleteProduct);

module.exports = router;